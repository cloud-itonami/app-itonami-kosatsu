import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAssertingAuthority {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeSinceTimestamp: {
      displayName: 'ActiveSinceTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    authorityId: {
      displayName: 'AuthorityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorityName: {
      displayName: 'AuthorityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorityType: {
      displayName: 'AuthorityType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didIdentifier: {
      displayName: 'DidIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Create or update an asserting authority record with DID verification.
   */
  export interface Params {
    readonly activeSinceTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly authorityId: ActionParam.PrimitiveType<'string'>;

    readonly authorityName: ActionParam.PrimitiveType<'string'>;

    readonly authorityType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update an asserting authority record with DID verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAssertingAuthority.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAssertingAuthority.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update an asserting authority record with DID verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeSinceTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} authorityId
 * @param {ActionParam.PrimitiveType<"string">} authorityName
 * @param {ActionParam.PrimitiveType<"string">} authorityType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didIdentifier
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAssertingAuthority extends ActionDefinition<registerAssertingAuthority.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAssertingAuthority';
    description: 'Create or update an asserting authority record with DID verification.';
    displayName: 'Register Asserting Authority';
    modifiedEntities: {
      AssertingAuthority: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAssertingAuthority.ParamsDefinition;
    rid: 'ri.action.register-asserting-authority';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-asserting-authority';

    signatures: registerAssertingAuthority.Signatures;
  };
  apiName: 'registerAssertingAuthority';
  type: 'action';
  unsanitizedApiName: 'register-asserting-authority';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAssertingAuthority: registerAssertingAuthority = {
  apiName: 'registerAssertingAuthority',
  type: 'action',
  unsanitizedApiName: 'register-asserting-authority',
  osdkMetadata: $osdkMetadata,
};
