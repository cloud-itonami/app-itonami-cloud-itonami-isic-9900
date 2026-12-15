import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitDeploymentIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatched: {
      displayName: 'Dispatched';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    missionName: {
      displayName: 'MissionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    missionType: {
      displayName: 'MissionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetJurisdiction: {
      displayName: 'TargetJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new MissionDeployment record from the deployment intake form.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatched?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly missionName: ActionParam.PrimitiveType<'string'>;

    readonly missionType: ActionParam.PrimitiveType<'string'>;

    readonly targetJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new MissionDeployment record from the deployment intake form.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitDeploymentIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitDeploymentIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new MissionDeployment record from the deployment intake form.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dispatched]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} missionName
 * @param {ActionParam.PrimitiveType<"string">} missionType
 * @param {ActionParam.PrimitiveType<"string">} targetJurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitDeploymentIntake extends ActionDefinition<submitDeploymentIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitDeploymentIntake';
    description: 'Creates a new MissionDeployment record from the deployment intake form.';
    displayName: 'Submit Deployment Intake';
    modifiedEntities: {
      MissionDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitDeploymentIntake.ParamsDefinition;
    rid: 'ri.action.submit-deployment-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-deployment-intake';

    signatures: submitDeploymentIntake.Signatures;
  };
  apiName: 'submitDeploymentIntake';
  type: 'action';
  unsanitizedApiName: 'submit-deployment-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitDeploymentIntake: submitDeploymentIntake = {
  apiName: 'submitDeploymentIntake',
  type: 'action',
  unsanitizedApiName: 'submit-deployment-intake',
  osdkMetadata: $osdkMetadata,
};
