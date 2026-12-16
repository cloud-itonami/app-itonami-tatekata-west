export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tatekata-west" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tatekata-west-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tatekatawestconstructionorchestration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTatekataWest" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tatekata West Construction Orchestration" as const;
export const ONTOLOGY_SUMMARY = "Ontology for civil and MEP construction robotics orchestration across foundation, structural, MEP, commissioning, and finishing phases with constitutional safety, sourcing, and witness-quorum gates." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tatekataWestConstructionOrchestrationToRepositoryAnchor",
    "fromObject": "ConstructionPhaseRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tatekataWestConstructionOrchestrationToCanonicalParent",
    "fromObject": "ConstructionPhaseRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/tatekata-west-construction-orchestration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConstructionPhaseRecord": "entityId",
  "ConstructionProgressRecord": "entityId",
  "MaterialAttestation": "entityId",
  "SafetyIncidentReport": "entityId",
  "SettlementRecord": "entityId",
  "SiteAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "advance-phase-state": {
    "objectType": "ConstructionPhaseRecord",
    "primaryKey": "entityId"
  },
  "certify-site-attestation": {
    "objectType": "SiteAttestation",
    "primaryKey": "entityId"
  },
  "execute-settlement": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "file-material-attestation": {
    "objectType": "MaterialAttestation",
    "primaryKey": "entityId"
  },
  "log-safety-incident": {
    "objectType": "SafetyIncidentReport",
    "primaryKey": "entityId"
  },
  "refresh-progress-rollup": {
    "objectType": "ConstructionProgressRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
