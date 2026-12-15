import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileCompetingClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimantAuthority: {
      displayName: 'ClaimantAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimPosition: {
      displayName: 'ClaimPosition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimViewId: {
      displayName: 'ClaimViewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filedTimestamp: {
      displayName: 'FiledTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Register a new competing claim view for a subject entity.
   */
  export interface Params {
    readonly claimantAuthority: ActionParam.PrimitiveType<'string'>;

    readonly claimPosition: ActionParam.PrimitiveType<'string'>;

    readonly claimViewId: ActionParam.PrimitiveType<'string'>;

    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new competing claim view for a subject entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileCompetingClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileCompetingClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new competing claim view for a subject entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimantAuthority
 * @param {ActionParam.PrimitiveType<"string">} claimPosition
 * @param {ActionParam.PrimitiveType<"string">} claimViewId
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileCompetingClaim extends ActionDefinition<fileCompetingClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileCompetingClaim';
    description: 'Register a new competing claim view for a subject entity.';
    displayName: 'File Competing Claim';
    modifiedEntities: {
      CompetingClaimView: {
        created: true;
        modified: false;
      };
    };
    parameters: fileCompetingClaim.ParamsDefinition;
    rid: 'ri.action.file-competing-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-competing-claim';

    signatures: fileCompetingClaim.Signatures;
  };
  apiName: 'fileCompetingClaim';
  type: 'action';
  unsanitizedApiName: 'file-competing-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileCompetingClaim: fileCompetingClaim = {
  apiName: 'fileCompetingClaim',
  type: 'action',
  unsanitizedApiName: 'file-competing-claim',
  osdkMetadata: $osdkMetadata,
};
