import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifySiteAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isFirmwareOpen: {
      displayName: 'IsFirmwareOpen';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    robotCount: {
      displayName: 'RobotCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    siteLocation: {
      displayName: 'SiteLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trajectoryDeterministic: {
      displayName: 'TrajectoryDeterministic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Create or update a site attestation verifying open firmware, deterministic trajectories, and robot presence.
   */
  export interface Params {
    readonly attestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFirmwareOpen: ActionParam.PrimitiveType<'boolean'>;

    readonly robotCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly siteLocation: ActionParam.PrimitiveType<'string'>;

    readonly trajectoryDeterministic: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a site attestation verifying open firmware, deterministic trajectories, and robot presence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifySiteAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifySiteAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a site attestation verifying open firmware, deterministic trajectories, and robot presence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFirmwareOpen
 * @param {ActionParam.PrimitiveType<"integer">} [robotCount]
 * @param {ActionParam.PrimitiveType<"string">} siteLocation
 * @param {ActionParam.PrimitiveType<"boolean">} trajectoryDeterministic
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifySiteAttestation extends ActionDefinition<certifySiteAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifySiteAttestation';
    description: 'Create or update a site attestation verifying open firmware, deterministic trajectories, and robot presence.';
    displayName: 'Certify Site Attestation';
    modifiedEntities: {
      SiteAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: certifySiteAttestation.ParamsDefinition;
    rid: 'ri.action.certify-site-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-site-attestation';

    signatures: certifySiteAttestation.Signatures;
  };
  apiName: 'certifySiteAttestation';
  type: 'action';
  unsanitizedApiName: 'certify-site-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifySiteAttestation: certifySiteAttestation = {
  apiName: 'certifySiteAttestation',
  type: 'action',
  unsanitizedApiName: 'certify-site-attestation',
  osdkMetadata: $osdkMetadata,
};
