import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkNetworkPost {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    platformSource: {
      displayName: 'PlatformSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postContent: {
      displayName: 'PostContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postedTimestamp: {
      displayName: 'PostedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    postId: {
      displayName: 'PostId';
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
   * Associate a network post with a subject entity or designation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly platformSource: ActionParam.PrimitiveType<'string'>;

    readonly postContent: ActionParam.PrimitiveType<'string'>;

    readonly postedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly postId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Associate a network post with a subject entity or designation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkNetworkPost.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkNetworkPost.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Associate a network post with a subject entity or designation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} platformSource
 * @param {ActionParam.PrimitiveType<"string">} postContent
 * @param {ActionParam.PrimitiveType<"timestamp">} postedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} postId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface linkNetworkPost extends ActionDefinition<linkNetworkPost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkNetworkPost';
    description: 'Associate a network post with a subject entity or designation.';
    displayName: 'Link Network Post';
    modifiedEntities: {
      NetworkPost: {
        created: true;
        modified: false;
      };
    };
    parameters: linkNetworkPost.ParamsDefinition;
    rid: 'ri.action.link-network-post';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-network-post';

    signatures: linkNetworkPost.Signatures;
  };
  apiName: 'linkNetworkPost';
  type: 'action';
  unsanitizedApiName: 'link-network-post';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkNetworkPost: linkNetworkPost = {
  apiName: 'linkNetworkPost',
  type: 'action',
  unsanitizedApiName: 'link-network-post',
  osdkMetadata: $osdkMetadata,
};
