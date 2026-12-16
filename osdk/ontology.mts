import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConstructionPhaseRecord = defineObject({
  apiName: "ConstructionPhaseRecord",
  displayName: "Construction Phase Record",
  pluralDisplayName: "Construction Phase Records",
  description: "Tracks a single construction phase (foundation excavation, structural assembly, MEP installation, commissioning, finishing handoff) through its state machine lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseState: str(),
    startedAt: ts(),
    completedAt: ts(),
    robotWitnessCount: int(),
    trajectoryDeterministic: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionProgressRecord = defineObject({
  apiName: "ConstructionProgressRecord",
  displayName: "Construction Progress Record",
  pluralDisplayName: "Construction Progress Records",
  description: "Aggregated progress rollup across all construction phases, refreshed by the refreshProgressRollup action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    overallCompletionPercent: dbl(),
    activePhaseCount: int(),
    lastRefreshedAt: ts(),
    rollupDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialAttestation = defineObject({
  apiName: "MaterialAttestation",
  displayName: "Material Attestation",
  pluralDisplayName: "Material Attestations",
  description: "Sourcing audit record for construction materials, binding IPFS-pinned evidence and member-held key signatures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    ipfsPin: str(),
    attestedAt: ts(),
    sourcingAuditPassed: bool(),
    memberKeyFingerprint: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncidentReport = defineObject({
  apiName: "SafetyIncidentReport",
  displayName: "Safety Incident Report",
  pluralDisplayName: "Safety Incident Reports",
  description: "Record of a safety incident logged during construction, triggering constitutional safety audit gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentType: str(),
    reportedAt: ts(),
    affectedPhase: str(),
    severityLevel: int(),
    safetyAuditTriggered: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "Financial settlement record for a construction phase, gated by Murakumo-only inference and consent-bound outward actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementAmount: dbl(),
    settledAt: ts(),
    consentBound: bool(),
    murakumoInferenceVerified: bool(),
    relatedPhase: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteAttestation = defineObject({
  apiName: "SiteAttestation",
  displayName: "Site Attestation",
  pluralDisplayName: "Site Attestations",
  description: "Site-level attestation binding open firmware, multi-robot witness quorum, and constitutional gate compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteIdentifier: str(),
    openFirmwareVerified: bool(),
    witnessQuorumMet: bool(),
    certifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPhaseHasProgress = defineLink({
  apiName: "phaseHasProgress",
  one: {
    object: objConstructionPhaseRecord,
    metadata: {
      apiName: "progressRecords",
      displayName: "progressRecords",
      pluralDisplayName: "progressRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionProgressRecord,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseHasMaterialAttestation = defineLink({
  apiName: "phaseHasMaterialAttestation",
  one: {
    object: objConstructionPhaseRecord,
    metadata: {
      apiName: "materialAttestations",
      displayName: "materialAttestations",
      pluralDisplayName: "materialAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialAttestation,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseHasSafetyIncident = defineLink({
  apiName: "phaseHasSafetyIncident",
  one: {
    object: objConstructionPhaseRecord,
    metadata: {
      apiName: "safetyIncidentReports",
      displayName: "safetyIncidentReports",
      pluralDisplayName: "safetyIncidentReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyIncidentReport,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseHasSettlement = defineLink({
  apiName: "phaseHasSettlement",
  one: {
    object: objConstructionPhaseRecord,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteAttestationCoversPhase = defineLink({
  apiName: "siteAttestationCoversPhase",
  one: {
    object: objSiteAttestation,
    metadata: {
      apiName: "coveredPhases",
      displayName: "coveredPhases",
      pluralDisplayName: "coveredPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionPhaseRecord,
    metadata: {
      apiName: "siteAttestation",
      displayName: "siteAttestation",
      pluralDisplayName: "siteAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tatekataWestConstructionOrchestrationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tatekataWestConstructionOrchestrationGovernedRecords",
      displayName: "tatekataWestConstructionOrchestrationGovernedRecords",
      pluralDisplayName: "tatekataWestConstructionOrchestrationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionPhaseRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tatekataWestConstructionOrchestrationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tatekataWestConstructionOrchestrationDomainItems",
      displayName: "tatekataWestConstructionOrchestrationDomainItems",
      pluralDisplayName: "tatekataWestConstructionOrchestrationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionPhaseRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAdvancePhaseState = defineCreateObjectAction({
  objectType: objConstructionPhaseRecord,
  apiName: "advance-phase-state",
  displayName: "Advance Phase State",
  description: "Transitions a construction phase record to its next state in the state machine, enforcing constitutional gate checks and robot witness quorum.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseState: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifySiteAttestation = defineCreateObjectAction({
  objectType: objSiteAttestation,
  apiName: "certify-site-attestation",
  displayName: "Certify Site Attestation",
  description: "Certifies a site attestation by verifying open firmware compliance, multi-robot witness quorum, and member-held key signatures.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteIdentifier: reqStr(),
    openFirmwareVerified: reqBool(),
    witnessQuorumMet: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSettlement = defineCreateObjectAction({
  objectType: objSettlementRecord,
  apiName: "execute-settlement",
  displayName: "Execute Settlement",
  description: "Executes a financial settlement gated by Murakumo-only inference verification and consent-bound outward action authorization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementAmount: reqDbl(),
    settledAt: reqTs(),
    consentBound: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileMaterialAttestation = defineCreateObjectAction({
  objectType: objMaterialAttestation,
  apiName: "file-material-attestation",
  displayName: "File Material Attestation",
  description: "Files a material sourcing attestation with IPFS-pinned site evidence and member-held key signature binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    ipfsPin: reqStr(),
    attestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncidentReport,
  apiName: "log-safety-incident",
  displayName: "Log Safety Incident",
  description: "Logs a safety incident during construction operations, triggering the constitutional safety audit gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentType: reqStr(),
    reportedAt: reqTs(),
    affectedPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshProgressRollup = defineCreateObjectAction({
  objectType: objConstructionProgressRecord,
  apiName: "refresh-progress-rollup",
  displayName: "Refresh Progress Rollup",
  description: "Recalculates the aggregate progress rollup across all construction phases and updates the integrity digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    overallCompletionPercent: reqDbl(),
    activePhaseCount: reqInt(),
    lastRefreshedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
