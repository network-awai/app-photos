import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Album } from '../objects/Album.js';

export namespace deleteAlbum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Album>;
    };
  };

  /**
   * Deletes an album that has no items and no active shares. Photos are not deleted.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Album>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deletes an album that has no items and no active shares. Photos are not deleted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteAlbum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteAlbum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deletes an album that has no items and no active shares. Photos are not deleted.
 * @param {ActionParam.ObjectType<Album>} objectToDeleteParameter
 */
export interface deleteAlbum extends ActionDefinition<deleteAlbum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteAlbum';
    description: 'Deletes an album that has no items and no active shares. Photos are not deleted.';
    displayName: 'Delete Album';
    modifiedEntities: {};
    parameters: deleteAlbum.ParamsDefinition;
    rid: 'ri.action.delete-album';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-album';

    signatures: deleteAlbum.Signatures;
  };
  apiName: 'deleteAlbum';
  type: 'action';
  unsanitizedApiName: 'delete-album';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteAlbum: deleteAlbum = {
  apiName: 'deleteAlbum',
  type: 'action',
  unsanitizedApiName: 'delete-album',
  osdkMetadata: $osdkMetadata,
};
