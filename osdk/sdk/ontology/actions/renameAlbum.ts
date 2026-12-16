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

export namespace renameAlbum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Album>;
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Changes an album's title.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Album>;

    readonly title: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Changes an album's title.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renameAlbum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renameAlbum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Changes an album's title.
 * @param {ActionParam.ObjectType<Album>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} title
 */
export interface renameAlbum extends ActionDefinition<renameAlbum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renameAlbum';
    description: "Changes an album's title.";
    displayName: 'Rename Album';
    modifiedEntities: {
      Album: {
        created: false;
        modified: true;
      };
    };
    parameters: renameAlbum.ParamsDefinition;
    rid: 'ri.action.rename-album';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rename-album';

    signatures: renameAlbum.Signatures;
  };
  apiName: 'renameAlbum';
  type: 'action';
  unsanitizedApiName: 'rename-album';
  osdkMetadata: typeof $osdkMetadata;
}

export const renameAlbum: renameAlbum = {
  apiName: 'renameAlbum',
  type: 'action',
  unsanitizedApiName: 'rename-album',
  osdkMetadata: $osdkMetadata,
};
