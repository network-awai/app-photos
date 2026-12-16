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

export namespace unfavoritePhoto {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    isFavorite: {
      displayName: 'IsFavorite';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Photo>;
    };
  };

  /**
   * Removes a photo from favorites.
   */
  export interface Params {
    readonly isFavorite: ActionParam.PrimitiveType<'boolean'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Photo>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes a photo from favorites.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: unfavoritePhoto.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<unfavoritePhoto.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Removes a photo from favorites.
 * @param {ActionParam.PrimitiveType<"boolean">} isFavorite
 * @param {ActionParam.ObjectType<Photo>} objectToModifyParameter
 */
export interface unfavoritePhoto extends ActionDefinition<unfavoritePhoto.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'unfavoritePhoto';
    description: 'Removes a photo from favorites.';
    displayName: 'Remove from Favorites';
    modifiedEntities: {
      Photo: {
        created: false;
        modified: true;
      };
    };
    parameters: unfavoritePhoto.ParamsDefinition;
    rid: 'ri.action.unfavorite-photo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'unfavorite-photo';

    signatures: unfavoritePhoto.Signatures;
  };
  apiName: 'unfavoritePhoto';
  type: 'action';
  unsanitizedApiName: 'unfavorite-photo';
  osdkMetadata: typeof $osdkMetadata;
}

export const unfavoritePhoto: unfavoritePhoto = {
  apiName: 'unfavoritePhoto',
  type: 'action',
  unsanitizedApiName: 'unfavorite-photo',
  osdkMetadata: $osdkMetadata,
};
