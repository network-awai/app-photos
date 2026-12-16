import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyEdit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedAt: {
      displayName: 'AppliedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    editId: {
      displayName: 'EditId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    editKind: {
      displayName: 'EditKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filterName: {
      displayName: 'FilterName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    photoId: {
      displayName: 'PhotoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rotationDegrees: {
      displayName: 'RotationDegrees';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Applies a non-destructive edit to an active photo. An orient edit rotates by 90, 180 or 270 degrees.
   */
  export interface Params {
    readonly appliedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly editId: ActionParam.PrimitiveType<'string'>;

    readonly editKind: ActionParam.PrimitiveType<'string'>;

    readonly filterName?: ActionParam.PrimitiveType<'string'> | null;

    readonly photoId: ActionParam.PrimitiveType<'string'>;

    readonly rotationDegrees: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies a non-destructive edit to an active photo. An orient edit rotates by 90, 180 or 270 degrees.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyEdit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyEdit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies a non-destructive edit to an active photo. An orient edit rotates by 90, 180 or 270 degrees.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appliedAt
 * @param {ActionParam.PrimitiveType<"string">} editId
 * @param {ActionParam.PrimitiveType<"string">} editKind
 * @param {ActionParam.PrimitiveType<"string">} [filterName]
 * @param {ActionParam.PrimitiveType<"string">} photoId
 * @param {ActionParam.PrimitiveType<"integer">} rotationDegrees
 */
export interface applyEdit extends ActionDefinition<applyEdit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyEdit';
    description: 'Applies a non-destructive edit to an active photo. An orient edit rotates by 90, 180 or 270 degrees.';
    displayName: 'Apply Edit';
    modifiedEntities: {
      Edit: {
        created: true;
        modified: false;
      };
    };
    parameters: applyEdit.ParamsDefinition;
    rid: 'ri.action.apply-edit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-edit';

    signatures: applyEdit.Signatures;
  };
  apiName: 'applyEdit';
  type: 'action';
  unsanitizedApiName: 'apply-edit';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyEdit: applyEdit = {
  apiName: 'applyEdit',
  type: 'action',
  unsanitizedApiName: 'apply-edit',
  osdkMetadata: $osdkMetadata,
};
