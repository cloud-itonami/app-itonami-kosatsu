import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DesignationNotice } from './DesignationNotice.js';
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

export namespace DelistingEvent {
  export type PropertyKeys =
    | 'createdAt'
    | 'delistingId'
    | 'effectiveTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'noticeId'
    | 'reasonCode'
    | 'recordedBy'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly designationNotice: $SingleLinkAccessor<DesignationNotice>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DelistingId'
     */
    readonly delistingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EffectiveTimestamp'
     */
    readonly effectiveTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'NoticeId'
     */
    readonly noticeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReasonCode'
     */
    readonly reasonCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordedBy'
     */
    readonly recordedBy: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DelistingEvent, DelistingEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DelistingEvent.Props = keyof DelistingEvent.Props,
  > = $Osdk.Instance<DelistingEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DelistingEvent.Props = keyof DelistingEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DelistingEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DelistingEvent';
  primaryKeyApiName: 'delistingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DelistingEvent.ObjectSet;
    props: DelistingEvent.Props;
    linksType: DelistingEvent.Links;
    strictProps: DelistingEvent.StrictProps;
    requiredProps: 'delistingId';
    apiName: 'DelistingEvent';
    description: 'An event recording the removal or expiration of a prior designation.';
    displayName: 'Delisting Event';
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
      designationNotice: $ObjectMetadata.Link<DesignationNotice, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'delistingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DelistingId'
       */
      delistingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveTimestamp'
       */
      effectiveTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'NoticeId'
       */
      noticeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReasonCode'
       */
      reasonCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedBy'
       */
      recordedBy: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DelistingEvent';
    status: 'ACTIVE';
    titleProperty: 'delistingId';
    type: 'object';
    visibility: undefined;
  };
}

export const DelistingEvent = {
  type: 'object',
  apiName: 'DelistingEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'delistingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DelistingEvent',
  },
} satisfies DelistingEvent & { internalDoNotUseMetadata: { rid: string } } as DelistingEvent;
