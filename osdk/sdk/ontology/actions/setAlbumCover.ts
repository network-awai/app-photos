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

export namespace setAlbumCover {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverPhotoId: {
      displayName: 'CoverPhotoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Album>;
    };
  };

  /**
   * Uses a photo that is in the album as its cover.
   */
  export interface Params {
    readonly coverPhotoId: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Album>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Uses a photo that is in the album as its cover.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: setAlbumCover.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<setAlbumCover.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Uses a photo that is in the album as its cover.
 * @param {ActionParam.PrimitiveType<"string">} coverPhotoId
 * @param {ActionParam.ObjectType<Album>} objectToModifyParameter
 */
export interface setAlbumCover extends ActionDefinition<setAlbumCover.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'setAlbumCover';
    description: 'Uses a photo that is in the album as its cover.';
    displayName: 'Set Album Cover';
    modifiedEntities: {
      Album: {
        created: false;
        modified: true;
      };
    };
    parameters: setAlbumCover.ParamsDefinition;
    rid: 'ri.action.set-album-cover';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'set-album-cover';

    signatures: setAlbumCover.Signatures;
  };
  apiName: 'setAlbumCover';
  type: 'action';
  unsanitizedApiName: 'set-album-cover';
  osdkMetadata: typeof $osdkMetadata;
}

export const setAlbumCover: setAlbumCover = {
  apiName: 'setAlbumCover',
  type: 'action',
  unsanitizedApiName: 'set-album-cover',
  osdkMetadata: $osdkMetadata,
};
