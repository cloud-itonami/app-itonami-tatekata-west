import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshProgressRollup {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activePhaseCount: {
      displayName: 'ActivePhaseCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    blockerCount: {
      displayName: 'BlockerCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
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
    isMurakumoInference: {
      displayName: 'IsMurakumoInference';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    overallCompletionPercent: {
      displayName: 'OverallCompletionPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Recalculate aggregate completion metrics across all active phases using Murakumo-only inference.
   */
  export interface Params {
    readonly activePhaseCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly blockerCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMurakumoInference: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdated: ActionParam.PrimitiveType<'timestamp'>;

    readonly overallCompletionPercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculate aggregate completion metrics across all active phases using Murakumo-only inference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshProgressRollup.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshProgressRollup.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculate aggregate completion metrics across all active phases using Murakumo-only inference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activePhaseCount]
 * @param {ActionParam.PrimitiveType<"integer">} [blockerCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMurakumoInference
 * @param {ActionParam.PrimitiveType<"timestamp">} lastUpdated
 * @param {ActionParam.PrimitiveType<"double">} overallCompletionPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshProgressRollup extends ActionDefinition<refreshProgressRollup.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshProgressRollup';
    description: 'Recalculate aggregate completion metrics across all active phases using Murakumo-only inference.';
    displayName: 'Refresh Progress Rollup';
    modifiedEntities: {
      ConstructionProgressRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshProgressRollup.ParamsDefinition;
    rid: 'ri.action.refresh-progress-rollup';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-progress-rollup';

    signatures: refreshProgressRollup.Signatures;
  };
  apiName: 'refreshProgressRollup';
  type: 'action';
  unsanitizedApiName: 'refresh-progress-rollup';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshProgressRollup: refreshProgressRollup = {
  apiName: 'refreshProgressRollup',
  type: 'action',
  unsanitizedApiName: 'refresh-progress-rollup',
  osdkMetadata: $osdkMetadata,
};
