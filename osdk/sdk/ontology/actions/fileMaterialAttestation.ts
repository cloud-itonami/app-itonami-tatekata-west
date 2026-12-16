import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileMaterialAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    ipfsPin: {
      displayName: 'IpfsPin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    memberKeyFingerprint: {
      displayName: 'MemberKeyFingerprint';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourcingAuditPassed: {
      displayName: 'SourcingAuditPassed';
      multiplicity: false;
      nullable: true;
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
   * Files a material sourcing attestation with IPFS-pinned site evidence and member-held key signature binding.
   */
  export interface Params {
    readonly attestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipfsPin: ActionParam.PrimitiveType<'string'>;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly memberKeyFingerprint?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourcingAuditPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files a material sourcing attestation with IPFS-pinned site evidence and member-held key signature binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileMaterialAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileMaterialAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files a material sourcing attestation with IPFS-pinned site evidence and member-held key signature binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attestedAt
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ipfsPin
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"string">} [memberKeyFingerprint]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [sourcingAuditPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileMaterialAttestation extends ActionDefinition<fileMaterialAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileMaterialAttestation';
    description: 'Files a material sourcing attestation with IPFS-pinned site evidence and member-held key signature binding.';
    displayName: 'File Material Attestation';
    modifiedEntities: {
      MaterialAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: fileMaterialAttestation.ParamsDefinition;
    rid: 'ri.action.file-material-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-material-attestation';

    signatures: fileMaterialAttestation.Signatures;
  };
  apiName: 'fileMaterialAttestation';
  type: 'action';
  unsanitizedApiName: 'file-material-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileMaterialAttestation: fileMaterialAttestation = {
  apiName: 'fileMaterialAttestation',
  type: 'action',
  unsanitizedApiName: 'file-material-attestation',
  osdkMetadata: $osdkMetadata,
};
