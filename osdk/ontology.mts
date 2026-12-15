import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mar under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCountryProfile = defineObject({
  apiName: "CountryProfile",
  displayName: "Country Profile",
  pluralDisplayName: "Country Profiles",
  description: "Top-level ISO 3166 country record for Morocco (MAR), anchoring all compliance and culture artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    countryName: str(),
    nativeName: str(),
    currencyCode: str(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRegulation = defineObject({
  apiName: "MarketEntryRegulation",
  displayName: "Market-Entry Regulation",
  pluralDisplayName: "Market-Entry Regulations",
  description: "A single statute, decree, or regulatory instrument governing public-sector market entry and procurement in Morocco.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationCode: str(),
    regulationTitle: str(),
    regulationType: str(),
    effectiveDate: ts(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A defined phase in the market-entry compliance workflow (registration, qualification, award, contract).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    sequenceOrder: int(),
    estimatedDurationDays: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single catalogued cultural item (national dish, protected product, craft, festival, heritage site) for Morocco.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    category: str(),
    itemName: str(),
    itemNameLocal: str(),
    summaryText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistryRecord = defineObject({
  apiName: "ProcurementRegistryRecord",
  displayName: "Procurement Registry Record",
  pluralDisplayName: "Procurement Registry Records",
  description: "An entity registered in the public procurement registry, representing a supplier or bidder.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryNumber: str(),
    legalForm: str(),
    registrationDate: ts(),
    isActive: bool(),
    taxStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuditLedgerEntry = defineObject({
  apiName: "GovernanceAuditLedgerEntry",
  displayName: "Governance Audit Ledger Entry",
  pluralDisplayName: "Governance Audit Ledger Entrys",
  description: "An immutable audit-ledger entry recording a governance decision or state transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionCode: str(),
    actorId: str(),
    occurredAt: ts(),
    decisionOutcome: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCountryHasRegulation = defineLink({
  apiName: "countryHasRegulation",
  one: {
    object: objCountryProfile,
    metadata: {
      apiName: "regulations",
      displayName: "regulations",
      pluralDisplayName: "regulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegulation,
    metadata: {
      apiName: "country",
      displayName: "country",
      pluralDisplayName: "country",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulationGovernsPhase = defineLink({
  apiName: "regulationGovernsPhase",
  one: {
    object: objMarketEntryRegulation,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "governingRegulation",
      displayName: "governingRegulation",
      pluralDisplayName: "governingRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCountryHasCultureEntry = defineLink({
  apiName: "countryHasCultureEntry",
  one: {
    object: objCountryProfile,
    metadata: {
      apiName: "cultureEntries",
      displayName: "cultureEntries",
      pluralDisplayName: "cultureEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "country",
      displayName: "country",
      pluralDisplayName: "country",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryRecordSubjectToRegulation = defineLink({
  apiName: "registryRecordSubjectToRegulation",
  one: {
    object: objProcurementRegistryRecord,
    metadata: {
      apiName: "applicableRegulations",
      displayName: "applicableRegulations",
      pluralDisplayName: "applicableRegulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegulation,
    metadata: {
      apiName: "subjectRecords",
      displayName: "subjectRecords",
      pluralDisplayName: "subjectRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceEntryAuditsRecord = defineLink({
  apiName: "governanceEntryAuditsRecord",
  one: {
    object: objGovernanceAuditLedgerEntry,
    metadata: {
      apiName: "auditedRecords",
      displayName: "auditedRecords",
      pluralDisplayName: "auditedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistryRecord,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCountryRegulationSource = defineCreateObjectAction({
  objectType: objMarketEntryRegulation,
  apiName: "verify-country-regulation-source",
  displayName: "Verify Country Regulation Source",
  description: "Fetch and verify the authoritative source URL for a regulation, updating retrievedAt and confirming the regulation is in force.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regulationCode: reqStr(),
    regulationTitle: reqStr(),
    regulationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterProcurementEntity = defineCreateObjectAction({
  objectType: objProcurementRegistryRecord,
  apiName: "register-procurement-entity",
  displayName: "Register Procurement Entity",
  description: "Create or update a procurement registry record with validated legal form and tax status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryNumber: reqStr(),
    legalForm: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogCultureItem = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "catalog-culture-item",
  displayName: "Catalog Culture Item",
  description: "Add a new culture catalog entry with a verified source URL and retrievedAt timestamp; reject entries without spec-basis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    category: reqStr(),
    itemName: reqStr(),
    itemNameLocal: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition a market entrant's compliance status to the next phase in the sequence, enforcing mandatory phase ordering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    phaseLabel: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendGovernanceAuditEntry = defineCreateObjectAction({
  objectType: objGovernanceAuditLedgerEntry,
  apiName: "append-governance-audit-entry",
  displayName: "Append Governance Audit Entry",
  description: "Append an immutable audit-ledger entry recording a governance decision, ensuring append-only semantics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionCode: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
