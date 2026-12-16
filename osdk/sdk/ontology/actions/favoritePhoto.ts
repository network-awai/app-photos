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

export namespace favoritePhoto {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    favoritedAt: {
      displayName: 'FavoritedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
   * Marks an active photo as a favorite.
   */
  export interface Params {
    readonly favoritedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isFavorite: ActionParam.PrimitiveType<'boolean'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Photo>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an active photo as a favorite.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: favoritePhoto.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<favoritePhoto.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an active photo as a favorite.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [favoritedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} isFavorite
 * @param {ActionParam.ObjectType<Photo>} objectToModifyParameter
 */
export interface favoritePhoto extends ActionDefinition<favoritePhoto.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'favoritePhoto';
    description: 'Marks an active photo as a favorite.';
    displayName: 'Add to Favorites';
    modifiedEntities: {
      Photo: {
        created: false;
        modified: true;
      };
    };
    parameters: favoritePhoto.ParamsDefinition;
    rid: 'ri.action.favorite-photo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'favorite-photo';

    signatures: favoritePhoto.Signatures;
  };
  apiName: 'favoritePhoto';
  type: 'action';
  unsanitizedApiName: 'favorite-photo';
  osdkMetadata: typeof $osdkMetadata;
}

export const favoritePhoto: favoritePhoto = {
  apiName: 'favoritePhoto',
  type: 'action',
  unsanitizedApiName: 'favorite-photo',
  osdkMetadata: $osdkMetadata,
};
