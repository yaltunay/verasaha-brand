/**
 * VeraSaha UI standards contract validation (no consumer writes).
 * Validates canonical document path, required sections, unique component ids/classes,
 * referenced token CSS variables against generated assets/verasaha.css, and companion paths.
 */
const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");
const contractPath = path.join(repoRoot, "config", "ui-component-contract.json");

function fail(message) {
  console.error(`❌ ${message}`);
  process.exit(1);
}

function ok(message) {
  console.log(`✅ ${message}`);
}

function main() {
  if (!fs.existsSync(contractPath)) {
    fail(`Missing UI contract JSON: ${contractPath}`);
  }

  let contract;
  try {
    contract = JSON.parse(fs.readFileSync(contractPath, "utf8"));
  } catch (err) {
    fail(`Invalid JSON in ui-component-contract.json: ${err.message}`);
  }

  if (contract.schema !== "verasaha-ui-component-contract-v1") {
    fail(`Unexpected schema: ${contract.schema}`);
  }

  const docRel = contract.canonicalDocument || "config/UI_STANDARDS_CONTRACT.md";
  const docPath = path.join(repoRoot, docRel);
  if (!fs.existsSync(docPath)) {
    fail(`Canonical UI standards document missing: ${docRel}`);
  }
  ok(`Canonical document exists: ${docRel}`);

  const doc = fs.readFileSync(docPath, "utf8");
  for (const section of contract.requiredDocumentSections || []) {
    if (!doc.includes(section)) {
      fail(`UI standards document missing required section heading text: ${section}`);
    }
  }
  ok(`Required document sections present (${(contract.requiredDocumentSections || []).length})`);

  for (const rel of [contract.tokenSource, contract.tokenContract, contract.generatedCss]) {
    if (!rel) continue;
    const abs = path.join(repoRoot, rel);
    if (!fs.existsSync(abs)) {
      fail(`Referenced path missing: ${rel}`);
    }
  }
  ok("Token source, token contract, and generated CSS paths exist");

  const css = fs.readFileSync(path.join(repoRoot, contract.generatedCss), "utf8");
  for (const varName of contract.requiredTokenCssVariables || []) {
    if (!css.includes(varName)) {
      fail(`Generated CSS missing required token for UI contract: ${varName}`);
    }
  }
  ok("Required UI-contract token CSS variables present in assets/verasaha.css");

  const components = contract.components || [];
  if (!Array.isArray(components) || components.length === 0) {
    fail("ui-component-contract.json must declare components[]");
  }

  const ids = new Set();
  const classOwners = new Map();
  for (const component of components) {
    if (!component.id) fail("Component entry missing id");
    if (ids.has(component.id)) fail(`Duplicate component id: ${component.id}`);
    ids.add(component.id);

    const classes = component.appClasses || [];
    for (const className of classes) {
      // Allow intentional shared base class reuse (admin-btn) across variants;
      // forbid the same full class list signature duplication via id uniqueness only.
      if (!classOwners.has(className)) {
        classOwners.set(className, component.id);
      }
    }

    for (const token of component.tokens || []) {
      if (!css.includes(token)) {
        fail(`Component ${component.id} references missing CSS token: ${token}`);
      }
    }
  }
  ok(`Component entries valid (${components.length}); referenced tokens resolve`);

  // Ensure approved examples map to known classes
  const allClasses = new Set();
  for (const component of components) {
    for (const c of component.appClasses || []) allClasses.add(c);
  }
  for (const [label, example] of Object.entries(contract.approvedExamples || {})) {
    for (const className of example.appClasses || []) {
      if (!allClasses.has(className)) {
        fail(`Approved example "${label}" references undeclared app class: ${className}`);
      }
    }
  }
  ok("Approved examples reference declared app classes");

  // Document must contain approved example labels
  for (const label of Object.keys(contract.approvedExamples || {})) {
    if (!doc.includes(label)) {
      fail(`UI standards document missing approved example label: ${label}`);
    }
  }
  ok("Approved example labels present in canonical document");

  const formCopy = contract.formCopyStandard;
  if (!formCopy || typeof formCopy !== "object") {
    fail("ui-component-contract.json must declare formCopyStandard");
  }
  if (formCopy.documentSection !== "Form-copy and placeholder standard") {
    fail("formCopyStandard.documentSection must reference Form-copy and placeholder standard");
  }
  if (!formCopy.approvedLabelExample || !doc.includes(formCopy.approvedLabelExample)) {
    fail("formCopyStandard.approvedLabelExample missing from canonical document");
  }
  if (!formCopy.approvedPlaceholderExample || !doc.includes(formCopy.approvedPlaceholderExample)) {
    fail("formCopyStandard.approvedPlaceholderExample missing from canonical document");
  }
  if (!formCopy.forbiddenVisibleLabelExample) {
    fail("formCopyStandard.forbiddenVisibleLabelExample is required");
  }
  if (formCopy.placeholderNeverReplacesLabel !== true) {
    fail("formCopyStandard.placeholderNeverReplacesLabel must be true");
  }
  if (!Array.isArray(formCopy.placeholderPreferenceOrder) || formCopy.placeholderPreferenceOrder.length < 3) {
    fail("formCopyStandard.placeholderPreferenceOrder must list at least three preference steps");
  }
  ok("Form-copy and placeholder standard recorded in manifest and document");

  const typography = contract.typographyStandard;
  if (!typography || typeof typography !== "object") {
    fail("ui-component-contract.json must declare typographyStandard");
  }
  if (typography.documentSection !== "Semantic Typography Roles") {
    fail("typographyStandard.documentSection must reference Semantic Typography Roles");
  }
  if (!doc.includes("Semantic Typography Roles")) {
    fail("Canonical document missing Semantic Typography Roles section");
  }
  const fieldLabel = typography.fieldLabel;
  if (!fieldLabel || fieldLabel.roleId !== "field-label") {
    fail("typographyStandard.fieldLabel.roleId must be field-label");
  }
  if (fieldLabel.fontSizeToken !== "--vs-sys-type-font-size-label-field") {
    fail("field-label must reference --vs-sys-type-font-size-label-field");
  }
  if (fieldLabel.fontSizeRaw !== "13px") {
    fail("field-label fontSizeRaw must be exactly 13px");
  }
  if (fieldLabel.colorToken !== "--vs-sys-color-on-surface-variant") {
    fail("field-label colorToken must be --vs-sys-color-on-surface-variant");
  }
  if (fieldLabel.appClass !== "admin-label" || typography.canonicalAppFieldLabelClass !== "admin-label") {
    fail("canonical App field-label class must be admin-label");
  }
  if (!css.includes(fieldLabel.fontSizeToken)) {
    fail(`Generated CSS missing field-label size token: ${fieldLabel.fontSizeToken}`);
  }
  if (!css.includes(`${fieldLabel.fontSizeToken}: 13px`)) {
    fail("Generated CSS must expose label-field size as exactly 13px");
  }
  if (css.includes("0.82rem")) {
    fail("Generated Brand CSS must not introduce raw 0.82rem");
  }
  const tokenJson = fs.readFileSync(path.join(repoRoot, contract.tokenSource), "utf8");
  const thirteenMatches = tokenJson.match(/"13px"/g) || [];
  if (thirteenMatches.length !== 1) {
    fail(`design-tokens.json must contain exactly one "13px" raw value (found ${thirteenMatches.length})`);
  }
  if (tokenJson.includes("0.82rem")) {
    fail("design-tokens.json must not contain 0.82rem");
  }
  const roleIds = typography.requiredRoleIds || [];
  if (!Array.isArray(roleIds) || roleIds.length < 18) {
    fail("typographyStandard.requiredRoleIds must list all required typography roles");
  }
  const uniqueRoles = new Set(roleIds);
  if (uniqueRoles.size !== roleIds.length) {
    fail("typographyStandard.requiredRoleIds must be unique");
  }
  if (!uniqueRoles.has("field-label") || !uniqueRoles.has("inline-label")) {
    fail("requiredRoleIds must include field-label and inline-label");
  }
  for (const roleId of roleIds) {
    if (!doc.includes("`" + roleId + "`") && !doc.includes(`| \`${roleId}\``)) {
      // Role matrix uses `role-id` in first column
      if (!doc.includes(roleId)) {
        fail(`Canonical document missing typography role: ${roleId}`);
      }
    }
  }
  for (const example of fieldLabel.approvedExamples || []) {
    if (!doc.includes(example)) {
      fail(`field-label approved example missing from document: ${example}`);
    }
  }
  ok("Semantic typography roles and field-label 13px contract verified");

  if (contract.version !== "1.3.0") {
    fail(`ui-component-contract.json version must be 1.3.0 (found ${contract.version})`);
  }
  if (!doc.includes("**Contract version:** `1.3.0`") && !doc.includes("| Version | `1.3.0` |")) {
    fail("Canonical document must declare contract version 1.3.0 in header and/or §20");
  }
  ok("Contract version 1.3.0 aligned in JSON and document");

  if (!Array.isArray(contract.unresolvedDecisions)) {
    fail("unresolvedDecisions must be an array");
  }
  if (!Array.isArray(contract.deferredDecisions)) {
    fail("deferredDecisions must be an array");
  }
  if (!Array.isArray(contract.settledDecisions)) {
    fail("settledDecisions must be an array");
  }

  const settled = new Set(contract.settledDecisions);
  const unresolved = new Set(contract.unresolvedDecisions);
  const deferred = new Set(contract.deferredDecisions);

  const requiredSettled = [
    "tertiary-text-action",
    "modal-icon-only-close-optional",
    "chip-clear-semantic-contract",
    "loading-semantic-roles-only",
    "empty-kit-deferred",
    "error-kit-deferred-keep-validation-notification",
    "required-marker-freeze",
    "native-confirm-policy",
    "body-scroll-lock-deferred",
    "app-style-budget-hard-rule",
  ];
  for (const id of requiredSettled) {
    if (!settled.has(id)) {
      fail(`settledDecisions missing required Phase 2 id: ${id}`);
    }
  }

  const forbiddenUnresolved = [
    "tertiary-ghost-link-button-variant",
    "icon-only-modal-close-component",
  ];
  for (const id of forbiddenUnresolved) {
    if (unresolved.has(id)) {
      fail(`unresolvedDecisions must not retain settled Phase 2 id: ${id}`);
    }
  }

  for (const id of settled) {
    if (unresolved.has(id)) {
      fail(`Decision id listed as both settled and unresolved: ${id}`);
    }
  }

  const requiredUnresolved = [
    "dedicated-radio-chrome",
    "landing-mobile-semantic-component-catalogs",
    "permanent-required-field-marker-a-b-c",
  ];
  for (const id of requiredUnresolved) {
    if (!unresolved.has(id)) {
      fail(`unresolvedDecisions missing required open id: ${id}`);
    }
  }

  const requiredDeferred = [
    "full-loading-spinner-skeleton-kit",
    "app-reusable-empty-state-kit",
    "body-scroll-lock-implementation",
    "chip-clear-consumer-implementation",
    "tertiary-consumer-implementation",
  ];
  for (const id of requiredDeferred) {
    if (!deferred.has(id)) {
      fail(`deferredDecisions missing required id: ${id}`);
    }
  }

  ok(
    `Decision sets consistent (settled=${settled.size}, unresolved=${unresolved.size}, deferred=${deferred.size})`,
  );

  const loadingRoles = contract.loadingRoles || [];
  if (!Array.isArray(loadingRoles) || loadingRoles.length < 6) {
    fail("loadingRoles must list at least the six Phase 2 semantic loading roles");
  }
  ok(`Loading semantic roles declared (${loadingRoles.length})`);

  const phase2ComponentIds = ["button-tertiary", "close-icon-modal", "chip-clear"];
  for (const id of phase2ComponentIds) {
    if (!ids.has(id)) {
      fail(`components[] missing Phase 2 component id: ${id}`);
    }
  }
  ok("Phase 2 component ids present (button-tertiary, close-icon-modal, chip-clear)");

  if (!contract.budgetGuard || contract.budgetGuard.angularBudgetIncreaseAllowed !== false) {
    fail("budgetGuard.angularBudgetIncreaseAllowed must be false");
  }
  ok("App style-budget guard recorded in manifest");

  if (!doc.includes("Unresolved and deferred decisions")) {
    fail("Canonical document missing Unresolved and deferred decisions section");
  }

  console.log("UI contract verification passed.");
}

main();
