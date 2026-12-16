import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { AlbumItem } from '../objects/AlbumItem.js';

export namespace removePhotoFromAlbum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<AlbumItem>;
    };
  };

  /**
   * Takes a photo out of an album without deleting it.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<AlbumItem>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Takes a photo out of an album without deleting it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removePhotoFromAlbum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removePhotoFromAlbum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Takes a photo out of an album without deleting it.
 * @param {ActionParam.ObjectType<AlbumItem>} objectToDeleteParameter
 */
export interface removePhotoFromAlbum extends ActionDefinition<removePhotoFromAlbum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removePhotoFromAlbum';
    description: 'Takes a photo out of an album without deleting it.';
    displayName: 'Remove Photo from Album';
    modifiedEntities: {};
    parameters: removePhotoFromAlbum.ParamsDefinition;
    rid: 'ri.action.remove-photo-from-album';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-photo-from-album';

    signatures: removePhotoFromAlbum.Signatures;
  };
  apiName: 'removePhotoFromAlbum';
  type: 'action';
  unsanitizedApiName: 'remove-photo-from-album';
  osdkMetadata: typeof $osdkMetadata;
}

export const removePhotoFromAlbum: removePhotoFromAlbum = {
  apiName: 'removePhotoFromAlbum',
  type: 'action',
  unsanitizedApiName: 'remove-photo-from-album',
  osdkMetadata: $osdkMetadata,
};
