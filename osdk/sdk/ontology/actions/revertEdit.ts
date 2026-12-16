import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Edit } from '../objects/Edit.js';

export namespace revertEdit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    editState: {
      displayName: 'EditState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Edit>;
    };
    revertedAt: {
      displayName: 'RevertedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Reverts an applied edit.
   */
  export interface Params {
    readonly editState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Edit>;

    readonly revertedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reverts an applied edit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revertEdit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revertEdit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reverts an applied edit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} editState
 * @param {ActionParam.ObjectType<Edit>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} [revertedAt]
 */
export interface revertEdit extends ActionDefinition<revertEdit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revertEdit';
    description: 'Reverts an applied edit.';
    displayName: 'Revert Edit';
    modifiedEntities: {
      Edit: {
        created: false;
        modified: true;
      };
    };
    parameters: revertEdit.ParamsDefinition;
    rid: 'ri.action.revert-edit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revert-edit';

    signatures: revertEdit.Signatures;
  };
  apiName: 'revertEdit';
  type: 'action';
  unsanitizedApiName: 'revert-edit';
  osdkMetadata: typeof $osdkMetadata;
}

export const revertEdit: revertEdit = {
  apiName: 'revertEdit',
  type: 'action',
  unsanitizedApiName: 'revert-edit',
  osdkMetadata: $osdkMetadata,
};
