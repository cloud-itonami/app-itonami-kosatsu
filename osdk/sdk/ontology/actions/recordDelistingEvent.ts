import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDelistingEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    delistingId: {
      displayName: 'DelistingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectiveTimestamp: {
      displayName: 'EffectiveTimestamp';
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
    noticeId: {
      displayName: 'NoticeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reasonCode: {
      displayName: 'ReasonCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedBy: {
      displayName: 'RecordedBy';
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
   * Log a delisting event against an existing designation notice.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly delistingId: ActionParam.PrimitiveType<'string'>;

    readonly effectiveTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly noticeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reasonCode: ActionParam.PrimitiveType<'string'>;

    readonly recordedBy: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a delisting event against an existing designation notice.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDelistingEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDelistingEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a delisting event against an existing designation notice.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} delistingId
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [noticeId]
 * @param {ActionParam.PrimitiveType<"string">} reasonCode
 * @param {ActionParam.PrimitiveType<"string">} recordedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDelistingEvent extends ActionDefinition<recordDelistingEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDelistingEvent';
    description: 'Log a delisting event against an existing designation notice.';
    displayName: 'Record Delisting Event';
    modifiedEntities: {
      DelistingEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDelistingEvent.ParamsDefinition;
    rid: 'ri.action.record-delisting-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-delisting-event';

    signatures: recordDelistingEvent.Signatures;
  };
  apiName: 'recordDelistingEvent';
  type: 'action';
  unsanitizedApiName: 'record-delisting-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDelistingEvent: recordDelistingEvent = {
  apiName: 'recordDelistingEvent',
  type: 'action',
  unsanitizedApiName: 'record-delisting-event',
  osdkMetadata: $osdkMetadata,
};
