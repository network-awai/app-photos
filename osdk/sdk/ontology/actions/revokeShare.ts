import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Share } from '../objects/Share.js';

export namespace revokeShare {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Share>;
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shareState: {
      displayName: 'ShareState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Revokes an active share.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Share>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shareState: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active share.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeShare.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeShare.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active share.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.ObjectType<Share>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"string">} shareState
 */
export interface revokeShare extends ActionDefinition<revokeShare.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeShare';
    description: 'Revokes an active share.';
    displayName: 'Stop Sharing';
    modifiedEntities: {
      Share: {
        created: false;
        modified: true;
      };
    };
    parameters: revokeShare.ParamsDefinition;
    rid: 'ri.action.revoke-share';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-share';

    signatures: revokeShare.Signatures;
  };
  apiName: 'revokeShare';
  type: 'action';
  unsanitizedApiName: 'revoke-share';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeShare: revokeShare = {
  apiName: 'revokeShare',
  type: 'action',
  unsanitizedApiName: 'revoke-share',
  osdkMetadata: $osdkMetadata,
};
