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

export namespace trashPhoto {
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
    trashedAt: {
      displayName: 'TrashedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Moves an active photo to the trash.
   */
  export interface Params {
    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Photo>;

    readonly trashedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves an active photo to the trash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: trashPhoto.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<trashPhoto.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves an active photo to the trash.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.ObjectType<Photo>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} [trashedAt]
 */
export interface trashPhoto extends ActionDefinition<trashPhoto.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'trashPhoto';
    description: 'Moves an active photo to the trash.';
    displayName: 'Move Photo to Trash';
    modifiedEntities: {
      Photo: {
        created: false;
        modified: true;
      };
    };
    parameters: trashPhoto.ParamsDefinition;
    rid: 'ri.action.trash-photo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trash-photo';

    signatures: trashPhoto.Signatures;
  };
  apiName: 'trashPhoto';
  type: 'action';
  unsanitizedApiName: 'trash-photo';
  osdkMetadata: typeof $osdkMetadata;
}

export const trashPhoto: trashPhoto = {
  apiName: 'trashPhoto',
  type: 'action',
  unsanitizedApiName: 'trash-photo',
  osdkMetadata: $osdkMetadata,
};
