import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaterialAttestation } from './MaterialAttestation.js';
import type { SafetyIncidentReport } from './SafetyIncidentReport.js';
import type { SettlementRecord } from './SettlementRecord.js';
import type { SiteAttestation } from './SiteAttestation.js';
import type { ConstructionProgressRecord } from './ConstructionProgressRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ConstructionPhaseRecord {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isGatePassed'
    | 'phaseName'
    | 'startedAt'
    | 'stateMachineState'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly materialAttestations: MaterialAttestation.ObjectSet;
    readonly progressRecord: $SingleLinkAccessor<ConstructionProgressRecord>;
    readonly safetyIncidents: SafetyIncidentReport.ObjectSet;
    readonly settlements: SettlementRecord.ObjectSet;
    readonly siteAttestation: $SingleLinkAccessor<SiteAttestation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsGatePassed'
     */
    readonly isGatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseName'
     */
    readonly phaseName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StateMachineState'
     */
    readonly stateMachineState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ConstructionPhaseRecord, ConstructionPhaseRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConstructionPhaseRecord.Props = keyof ConstructionPhaseRecord.Props,
  > = $Osdk.Instance<ConstructionPhaseRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConstructionPhaseRecord.Props = keyof ConstructionPhaseRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConstructionPhaseRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConstructionPhaseRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConstructionPhaseRecord.ObjectSet;
    props: ConstructionPhaseRecord.Props;
    linksType: ConstructionPhaseRecord.Links;
    strictProps: ConstructionPhaseRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ConstructionPhaseRecord';
    description: 'Tracks a discrete construction phase (foundation excavation, structural assembly, MEP installation, commissioning, finishing handoff) with state machine transitions and cell config';
    displayName: 'Construction Phase Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      materialAttestations: $ObjectMetadata.Link<MaterialAttestation, true>;
      progressRecord: $ObjectMetadata.Link<ConstructionProgressRecord, false>;
      safetyIncidents: $ObjectMetadata.Link<SafetyIncidentReport, true>;
      settlements: $ObjectMetadata.Link<SettlementRecord, true>;
      siteAttestation: $ObjectMetadata.Link<SiteAttestation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsGatePassed'
       */
      isGatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseName'
       */
      phaseName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StateMachineState'
       */
      stateMachineState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ConstructionPhaseRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConstructionPhaseRecord = {
  type: 'object',
  apiName: 'ConstructionPhaseRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConstructionPhaseRecord',
  },
} satisfies ConstructionPhaseRecord & { internalDoNotUseMetadata: { rid: string } } as ConstructionPhaseRecord;
