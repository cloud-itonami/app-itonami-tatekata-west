export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tatekata-west" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tatekata-west-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tatekatawestconstructionorchestration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTatekataWest" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tatekata West Construction Orchestration" as const;
export const ONTOLOGY_SUMMARY = "Ontology for civil and MEP construction robotics orchestration across foundation, structural, MEP, commissioning, and finishing phases with constitutional safety gates and multi-robot witness quorum." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "MaterialAttestation": "entityId",
  "SafetyIncidentReport": "entityId",
  "SettlementRecord": "entityId",
  "SiteAttestation": "entityId",
  "ConstructionProgressRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "advance-phase-state": {
    "objectType": "ConstructionPhaseRecord",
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
  "execute-settlement": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "certify-site-attestation": {
    "objectType": "SiteAttestation",
    "primaryKey": "entityId"
  },
  "refresh-progress-rollup": {
    "objectType": "ConstructionProgressRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
