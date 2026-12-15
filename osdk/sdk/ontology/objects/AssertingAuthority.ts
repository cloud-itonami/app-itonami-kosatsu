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

export namespace AssertingAuthority {
  export type PropertyKeys =
    | 'activeSinceTimestamp'
    | 'authorityId'
    | 'authorityName'
    | 'authorityType'
    | 'createdAt'
    | 'didIdentifier'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly designationNotices: DesignationNotice.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveSinceTimestamp'
     */
    readonly activeSinceTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthorityId'
     */
    readonly authorityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AuthorityName'
     */
    readonly authorityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthorityType'
     */
    readonly authorityType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidIdentifier'
     */
    readonly didIdentifier: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AssertingAuthority, AssertingAuthority.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssertingAuthority.Props = keyof AssertingAuthority.Props,
  > = $Osdk.Instance<AssertingAuthority, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssertingAuthority.Props = keyof AssertingAuthority.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AssertingAuthority extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AssertingAuthority';
  primaryKeyApiName: 'authorityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AssertingAuthority.ObjectSet;
    props: AssertingAuthority.Props;
    linksType: AssertingAuthority.Links;
    strictProps: AssertingAuthority.StrictProps;
    requiredProps: 'authorityId';
    apiName: 'AssertingAuthority';
    description: 'An authority that asserts jurisdiction or attribution over designations and claims.';
    displayName: 'Asserting Authority';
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
      designationNotices: $ObjectMetadata.Link<DesignationNotice, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'authorityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveSinceTimestamp'
       */
      activeSinceTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorityId'
       */
      authorityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorityName'
       */
      authorityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorityType'
       */
      authorityType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidIdentifier'
       */
      didIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AssertingAuthority';
    status: 'ACTIVE';
    titleProperty: 'authorityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AssertingAuthority = {
  type: 'object',
  apiName: 'AssertingAuthority',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'authorityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AssertingAuthority',
  },
} satisfies AssertingAuthority & { internalDoNotUseMetadata: { rid: string } } as AssertingAuthority;
