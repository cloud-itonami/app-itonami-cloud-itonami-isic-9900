import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishPublicReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    publicationTimestamp: {
      displayName: 'PublicationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    publiclyAccessible: {
      displayName: 'PubliclyAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportUrl: {
      displayName: 'ReportUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewerCount: {
      displayName: 'ReviewerCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    transparencyLevel: {
      displayName: 'TransparencyLevel';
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
   * Publishes the mission outcome report to the transparency ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly publiclyAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportUrl: ActionParam.PrimitiveType<'string'>;

    readonly reviewerCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly transparencyLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes the mission outcome report to the transparency ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishPublicReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishPublicReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes the mission outcome report to the transparency ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [publiclyAccessible]
 * @param {ActionParam.PrimitiveType<"string">} reportUrl
 * @param {ActionParam.PrimitiveType<"integer">} [reviewerCount]
 * @param {ActionParam.PrimitiveType<"string">} transparencyLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishPublicReport extends ActionDefinition<publishPublicReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishPublicReport';
    description: 'Publishes the mission outcome report to the transparency ledger.';
    displayName: 'Publish Public Report';
    modifiedEntities: {
      PublicReport: {
        created: true;
        modified: false;
      };
    };
    parameters: publishPublicReport.ParamsDefinition;
    rid: 'ri.action.publish-public-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-public-report';

    signatures: publishPublicReport.Signatures;
  };
  apiName: 'publishPublicReport';
  type: 'action';
  unsanitizedApiName: 'publish-public-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishPublicReport: publishPublicReport = {
  apiName: 'publishPublicReport',
  type: 'action',
  unsanitizedApiName: 'publish-public-report',
  osdkMetadata: $osdkMetadata,
};
