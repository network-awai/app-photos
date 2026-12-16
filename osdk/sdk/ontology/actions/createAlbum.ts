import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createAlbum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    albumId: {
      displayName: 'AlbumId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates an empty album.
   */
  export interface Params {
    readonly albumId: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an empty album.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createAlbum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createAlbum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an empty album.
 * @param {ActionParam.PrimitiveType<"string">} albumId
 * @param {ActionParam.PrimitiveType<"string">} title
 */
export interface createAlbum extends ActionDefinition<createAlbum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createAlbum';
    description: 'Creates an empty album.';
    displayName: 'Create Album';
    modifiedEntities: {
      Album: {
        created: true;
        modified: false;
      };
    };
    parameters: createAlbum.ParamsDefinition;
    rid: 'ri.action.create-album';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-album';

    signatures: createAlbum.Signatures;
  };
  apiName: 'createAlbum';
  type: 'action';
  unsanitizedApiName: 'create-album';
  osdkMetadata: typeof $osdkMetadata;
}

export const createAlbum: createAlbum = {
  apiName: 'createAlbum',
  type: 'action',
  unsanitizedApiName: 'create-album',
  osdkMetadata: $osdkMetadata,
};
