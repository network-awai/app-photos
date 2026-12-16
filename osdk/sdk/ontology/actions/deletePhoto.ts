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

export namespace deletePhoto {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Photo>;
    };
  };

  /**
   * Permanently deletes a photo that is already in the trash and no longer in any album, share or face tag.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Photo>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Permanently deletes a photo that is already in the trash and no longer in any album, share or face tag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deletePhoto.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deletePhoto.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Permanently deletes a photo that is already in the trash and no longer in any album, share or face tag.
 * @param {ActionParam.ObjectType<Photo>} objectToDeleteParameter
 */
export interface deletePhoto extends ActionDefinition<deletePhoto.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deletePhoto';
    description: 'Permanently deletes a photo that is already in the trash and no longer in any album, share or face tag.';
    displayName: 'Delete Photo Forever';
    modifiedEntities: {};
    parameters: deletePhoto.ParamsDefinition;
    rid: 'ri.action.delete-photo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-photo';

    signatures: deletePhoto.Signatures;
  };
  apiName: 'deletePhoto';
  type: 'action';
  unsanitizedApiName: 'delete-photo';
  osdkMetadata: typeof $osdkMetadata;
}

export const deletePhoto: deletePhoto = {
  apiName: 'deletePhoto',
  type: 'action',
  unsanitizedApiName: 'delete-photo',
  osdkMetadata: $osdkMetadata,
};
