export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mar" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mar" as const;
export const ONTOLOGY_DISPLAY_NAME = "Morocco Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Morocco's public-sector market-entry, procurement compliance, and regional-culture catalog under ISO 3166 code MAR." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mar-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CountryProfile": "entityId",
  "MarketEntryRegulation": "entityId",
  "CompliancePhase": "entityId",
  "CultureCatalogEntry": "entityId",
  "ProcurementRegistryRecord": "entityId",
  "GovernanceAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-country-regulation-source": {
    "objectType": "MarketEntryRegulation",
    "primaryKey": "entityId"
  },
  "register-procurement-entity": {
    "objectType": "ProcurementRegistryRecord",
    "primaryKey": "entityId"
  },
  "catalog-culture-item": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "entityId"
  },
  "append-governance-audit-entry": {
    "objectType": "GovernanceAuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
