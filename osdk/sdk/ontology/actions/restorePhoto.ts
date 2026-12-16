import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Photo } from '../objects/Photo.js';

export namespace restorePhoto {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    lifecycleState: {
      displayName: 'LifecycleState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Photo>;
    };
  };

  /**
   * Restores a trashed photo.
   */
  export interface Params {
    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Photo>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Restores a trashed photo.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restorePhoto.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restorePhoto.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Restores a trashed photo.
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.ObjectType<Photo>} objectToModifyParameter
 */
export interface restorePhoto extends ActionDefinition<restorePhoto.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restorePhoto';
    description: 'Restores a trashed photo.';
    displayName: 'Restore Photo';
    modifiedEntities: {
      Photo: {
        created: false;
        modified: true;
      };
    };
    parameters: restorePhoto.ParamsDefinition;
    rid: 'ri.action.restore-photo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restore-photo';

    signatures: restorePhoto.Signatures;
  };
  apiName: 'restorePhoto';
  type: 'action';
  unsanitizedApiName: 'restore-photo';
  osdkMetadata: typeof $osdkMetadata;
}

export const restorePhoto: restorePhoto = {
  apiName: 'restorePhoto',
  type: 'action',
  unsanitizedApiName: 'restore-photo',
  osdkMetadata: $osdkMetadata,
};
