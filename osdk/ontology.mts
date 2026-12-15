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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9900 under ADR-2608130100 and ADR-0093.",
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

export const objMissionDeployment = defineObject({
  apiName: "MissionDeployment",
  displayName: "Mission Deployment",
  pluralDisplayName: "Mission Deployments",
  description: "A deployment intake record for a mission to be dispatched under ISIC 9900 extraterritorial activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionName: str(),
    targetJurisdiction: str(),
    missionType: str(),
    intakeTimestamp: ts(),
    dispatched: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccreditationAssessment = defineObject({
  apiName: "AccreditationAssessment",
  displayName: "Accreditation Assessment",
  pluralDisplayName: "Accreditation Assessments",
  description: "Per-jurisdiction regulatory assessment for mission accreditation and cross-border notification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    regulatoryStatus: str(),
    notificationRequired: bool(),
    assessmentTimestamp: ts(),
    riskScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMissionDispatch = defineObject({
  apiName: "MissionDispatch",
  displayName: "Mission Dispatch",
  pluralDisplayName: "Mission Dispatchs",
  description: "Dispatch record for an approved mission including logistics and personnel assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchTimestamp: ts(),
    personnelCount: int(),
    logisticsRoute: str(),
    governorApproval: bool(),
    estimatedDuration: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicReport = defineObject({
  apiName: "PublicReport",
  displayName: "Public Report",
  pluralDisplayName: "Public Reports",
  description: "Published public-report artifact documenting mission outcomes and transparency disclosures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationTimestamp: ts(),
    reportUrl: str(),
    transparencyLevel: str(),
    publiclyAccessible: bool(),
    reviewerCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPhase = defineObject({
  apiName: "GovernorPhase",
  displayName: "Governor Phase",
  pluralDisplayName: "Governor Phases",
  description: "A phase in the Mission Operations Governor superstep loop tracking mission lifecycle state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseStatus: str(),
    enteredAt: ts(),
    completedAt: ts(),
    checkpointRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsMeasurement = defineObject({
  apiName: "PhysicsMeasurement",
  displayName: "Physics Measurement",
  pluralDisplayName: "Physics Measurements",
  description: "Physical-AI measurement record from the robotics probe for mission logistics optimization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measurementType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    measuredAt: ts(),
    probeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeploymentHasAssessment = defineLink({
  apiName: "deploymentHasAssessment",
  one: {
    object: objMissionDeployment,
    metadata: {
      apiName: "accreditationAssessments",
      displayName: "accreditationAssessments",
      pluralDisplayName: "accreditationAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccreditationAssessment,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentEnablesDispatch = defineLink({
  apiName: "assessmentEnablesDispatch",
  one: {
    object: objAccreditationAssessment,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMissionDispatch,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchProducesReport = defineLink({
  apiName: "dispatchProducesReport",
  one: {
    object: objMissionDispatch,
    metadata: {
      apiName: "publicReports",
      displayName: "publicReports",
      pluralDisplayName: "publicReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicReport,
    metadata: {
      apiName: "dispatch",
      displayName: "dispatch",
      pluralDisplayName: "dispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPhaseTracksDeployment = defineLink({
  apiName: "governorPhaseTracksDeployment",
  one: {
    object: objGovernorPhase,
    metadata: {
      apiName: "trackedDeployments",
      displayName: "trackedDeployments",
      pluralDisplayName: "trackedDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMissionDeployment,
    metadata: {
      apiName: "governorPhase",
      displayName: "governorPhase",
      pluralDisplayName: "governorPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchInformsMeasurement = defineLink({
  apiName: "dispatchInformsMeasurement",
  one: {
    object: objMissionDispatch,
    metadata: {
      apiName: "physicsMeasurements",
      displayName: "physicsMeasurements",
      pluralDisplayName: "physicsMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsMeasurement,
    metadata: {
      apiName: "dispatch",
      displayName: "dispatch",
      pluralDisplayName: "dispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitDeploymentIntake = defineCreateObjectAction({
  objectType: objMissionDeployment,
  apiName: "submit-deployment-intake",
  displayName: "Submit Deployment Intake",
  description: "Creates a new MissionDeployment record from the deployment intake form.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionName: reqStr(),
    targetJurisdiction: reqStr(),
    missionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunAccreditationAssessment = defineCreateObjectAction({
  objectType: objAccreditationAssessment,
  apiName: "run-accreditation-assessment",
  displayName: "Run Accreditation Assessment",
  description: "Triggers the regulatory assessment for a jurisdiction and updates accreditation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    regulatoryStatus: reqStr(),
    notificationRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMissionDispatch = defineCreateObjectAction({
  objectType: objMissionDispatch,
  apiName: "approve-mission-dispatch",
  displayName: "Approve Mission Dispatch",
  description: "Approves and dispatches a mission after governor sign-off and accreditation clearance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchTimestamp: reqTs(),
    personnelCount: reqInt(),
    logisticsRoute: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishPublicReport = defineCreateObjectAction({
  objectType: objPublicReport,
  apiName: "publish-public-report",
  displayName: "Publish Public Report",
  description: "Publishes the mission outcome report to the transparency ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationTimestamp: reqTs(),
    reportUrl: reqStr(),
    transparencyLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernorPhase = defineCreateObjectAction({
  objectType: objGovernorPhase,
  apiName: "advance-governor-phase",
  displayName: "Advance Governor Phase",
  description: "Transitions the Mission Operations Governor to the next superstep phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseStatus: reqStr(),
    enteredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPhysicsMeasurement = defineCreateObjectAction({
  objectType: objPhysicsMeasurement,
  apiName: "record-physics-measurement",
  displayName: "Record Physics Measurement",
  description: "Logs a physical-AI probe measurement for logistics optimization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measurementType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
