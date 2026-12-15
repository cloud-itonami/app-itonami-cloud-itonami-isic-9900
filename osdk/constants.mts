export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9900" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-990-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitymissionoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9900" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mission Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for extraterritorial mission deployment, accreditation, dispatch, and public-report publication under ISIC Rev.5 9900." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-mission-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MissionDeployment": "entityId",
  "AccreditationAssessment": "entityId",
  "MissionDispatch": "entityId",
  "PublicReport": "entityId",
  "GovernorPhase": "entityId",
  "PhysicsMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-deployment-intake": {
    "objectType": "MissionDeployment",
    "primaryKey": "entityId"
  },
  "run-accreditation-assessment": {
    "objectType": "AccreditationAssessment",
    "primaryKey": "entityId"
  },
  "approve-mission-dispatch": {
    "objectType": "MissionDispatch",
    "primaryKey": "entityId"
  },
  "publish-public-report": {
    "objectType": "PublicReport",
    "primaryKey": "entityId"
  },
  "advance-governor-phase": {
    "objectType": "GovernorPhase",
    "primaryKey": "entityId"
  },
  "record-physics-measurement": {
    "objectType": "PhysicsMeasurement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
