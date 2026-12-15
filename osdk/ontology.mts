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
  description: "Common governed interface for cloud-itonami/app-itonami-tatekata-west under ADR-2608130100 and ADR-0093.",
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

export const objConstructionPhaseRecord = defineObject({
  apiName: "ConstructionPhaseRecord",
  displayName: "Construction Phase Record",
  pluralDisplayName: "Construction Phase Records",
  description: "Tracks a discrete construction phase (foundation excavation, structural assembly, MEP installation, commissioning, finishing handoff) with state machine transitions and cell config",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    stateMachineState: str(),
    startedAt: ts(),
    completedAt: ts(),
    isGatePassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialAttestation = defineObject({
  apiName: "MaterialAttestation",
  displayName: "Material Attestation",
  pluralDisplayName: "Material Attestations",
  description: "Sourcing audit record for construction materials including provenance, compliance, and IPFS-pinned evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    ipfsPin: str(),
    isCompliant: bool(),
    attestedAt: ts(),
    quantity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncidentReport = defineObject({
  apiName: "SafetyIncidentReport",
  displayName: "Safety Incident Report",
  pluralDisplayName: "Safety Incident Reports",
  description: "Record of safety events during construction with witness quorum verification and resolution tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentType: str(),
    witnessQuorumMet: bool(),
    reportedAt: ts(),
    isResolved: bool(),
    severityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "Financial settlement record for construction work including commissioning handoff and member-held key verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementAmount: dbl(),
    isConsentBound: bool(),
    settledAt: ts(),
    memberKeyVerified: bool(),
    phaseReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteAttestation = defineObject({
  apiName: "SiteAttestation",
  displayName: "Site Attestation",
  pluralDisplayName: "Site Attestations",
  description: "On-site verification record including deterministic trajectory validation and open firmware compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteLocation: str(),
    isFirmwareOpen: bool(),
    trajectoryDeterministic: bool(),
    attestedAt: ts(),
    robotCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionProgressRecord = defineObject({
  apiName: "ConstructionProgressRecord",
  displayName: "Construction Progress Record",
  pluralDisplayName: "Construction Progress Records",
  description: "Aggregated progress tracking across all construction phases with Murakumo-only inference constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    overallCompletionPercent: dbl(),
    lastUpdated: ts(),
    isMurakumoInference: bool(),
    activePhaseCount: int(),
    blockerCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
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
      apiName: "safetyIncidents",
      displayName: "safetyIncidents",
      pluralDisplayName: "safetyIncidents",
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
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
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

export const linkProgressRecordTracksPhase = defineLink({
  apiName: "progressRecordTracksPhase",
  one: {
    object: objConstructionProgressRecord,
    metadata: {
      apiName: "trackedPhases",
      displayName: "trackedPhases",
      pluralDisplayName: "trackedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionPhaseRecord,
    metadata: {
      apiName: "progressRecord",
      displayName: "progressRecord",
      pluralDisplayName: "progressRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdvancePhaseState = defineCreateObjectAction({
  objectType: objConstructionPhaseRecord,
  apiName: "advance-phase-state",
  displayName: "Advance Phase State",
  description: "Transition a construction phase record to its next state machine state, validating constitutional gates before commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    stateMachineState: reqStr(),
    startedAt: reqTs(),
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
  description: "Create or update a material attestation with IPFS-pinned evidence and sourcing audit compliance check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    ipfsPin: reqStr(),
    isCompliant: reqBool(),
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
  description: "Record a new safety incident with multi-robot witness quorum verification and severity scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentType: reqStr(),
    witnessQuorumMet: reqBool(),
    reportedAt: reqTs(),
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
  description: "Process a financial settlement with member-held key verification and consent-bound outward action gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementAmount: reqDbl(),
    isConsentBound: reqBool(),
    settledAt: reqTs(),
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
  description: "Create or update a site attestation verifying open firmware, deterministic trajectories, and robot presence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteLocation: reqStr(),
    isFirmwareOpen: reqBool(),
    trajectoryDeterministic: reqBool(),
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
  description: "Recalculate aggregate completion metrics across all active phases using Murakumo-only inference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    overallCompletionPercent: reqDbl(),
    lastUpdated: reqTs(),
    isMurakumoInference: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
