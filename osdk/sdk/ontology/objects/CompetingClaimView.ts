import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SubjectEntity } from './SubjectEntity.js';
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

export namespace CompetingClaimView {
  export type PropertyKeys =
    | 'claimantAuthority'
    | 'claimPosition'
    | 'claimViewId'
    | 'confidenceLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'filedTimestamp'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly subjectEntity: $SingleLinkAccessor<SubjectEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClaimantAuthority'
     */
    readonly claimantAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimPosition'
     */
    readonly claimPosition: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimViewId'
     */
    readonly claimViewId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceLevel'
     */
    readonly confidenceLevel: $PropType['double'] | undefined;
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
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FiledTimestamp'
     */
    readonly filedTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CompetingClaimView, CompetingClaimView.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompetingClaimView.Props = keyof CompetingClaimView.Props,
  > = $Osdk.Instance<CompetingClaimView, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompetingClaimView.Props = keyof CompetingClaimView.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CompetingClaimView extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CompetingClaimView';
  primaryKeyApiName: 'claimViewId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CompetingClaimView.ObjectSet;
    props: CompetingClaimView.Props;
    linksType: CompetingClaimView.Links;
    strictProps: CompetingClaimView.StrictProps;
    requiredProps: 'claimViewId';
    apiName: 'CompetingClaimView';
    description: "A record of conflicting or overlapping claims about a subject entity's designation status.";
    displayName: 'Competing Claim View';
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
      subjectEntity: $ObjectMetadata.Link<SubjectEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'claimViewId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClaimantAuthority'
       */
      claimantAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimPosition'
       */
      claimPosition: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimViewId'
       */
      claimViewId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceLevel'
       */
      confidenceLevel: $PropertyDef<'double', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FiledTimestamp'
       */
      filedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CompetingClaimView';
    status: 'ACTIVE';
    titleProperty: 'claimViewId';
    type: 'object';
    visibility: undefined;
  };
}

export const CompetingClaimView = {
  type: 'object',
  apiName: 'CompetingClaimView',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'claimViewId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CompetingClaimView',
  },
} satisfies CompetingClaimView & { internalDoNotUseMetadata: { rid: string } } as CompetingClaimView;
