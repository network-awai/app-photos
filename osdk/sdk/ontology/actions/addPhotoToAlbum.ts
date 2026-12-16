import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addPhotoToAlbum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    addedAt: {
      displayName: 'AddedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    albumId: {
      displayName: 'AlbumId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    albumItemId: {
      displayName: 'AlbumItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    photoId: {
      displayName: 'PhotoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    position: {
      displayName: 'Position';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Adds an active photo to an album at a position; a photo appears at most once per album.
   */
  export interface Params {
    readonly addedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly albumId: ActionParam.PrimitiveType<'string'>;

    readonly albumItemId: ActionParam.PrimitiveType<'string'>;

    readonly photoId: ActionParam.PrimitiveType<'string'>;

    readonly position: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds an active photo to an album at a position; a photo appears at most once per album.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addPhotoToAlbum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addPhotoToAlbum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds an active photo to an album at a position; a photo appears at most once per album.
 * @param {ActionParam.PrimitiveType<"timestamp">} addedAt
 * @param {ActionParam.PrimitiveType<"string">} albumId
 * @param {ActionParam.PrimitiveType<"string">} albumItemId
 * @param {ActionParam.PrimitiveType<"string">} photoId
 * @param {ActionParam.PrimitiveType<"integer">} position
 */
export interface addPhotoToAlbum extends ActionDefinition<addPhotoToAlbum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addPhotoToAlbum';
    description: 'Adds an active photo to an album at a position; a photo appears at most once per album.';
    displayName: 'Add Photo to Album';
    modifiedEntities: {
      AlbumItem: {
        created: true;
        modified: false;
      };
    };
    parameters: addPhotoToAlbum.ParamsDefinition;
    rid: 'ri.action.add-photo-to-album';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-photo-to-album';

    signatures: addPhotoToAlbum.Signatures;
  };
  apiName: 'addPhotoToAlbum';
  type: 'action';
  unsanitizedApiName: 'add-photo-to-album';
  osdkMetadata: typeof $osdkMetadata;
}

export const addPhotoToAlbum: addPhotoToAlbum = {
  apiName: 'addPhotoToAlbum',
  type: 'action',
  unsanitizedApiName: 'add-photo-to-album',
  osdkMetadata: $osdkMetadata,
};
