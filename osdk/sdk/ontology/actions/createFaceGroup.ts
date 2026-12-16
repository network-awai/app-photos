import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createFaceGroup {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    faceGroupId: {
      displayName: 'FaceGroupId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    label: {
      displayName: 'Label';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a face group for a person recognised in the library.
   */
  export interface Params {
    readonly faceGroupId: ActionParam.PrimitiveType<'string'>;

    readonly label: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a face group for a person recognised in the library.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createFaceGroup.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createFaceGroup.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a face group for a person recognised in the library.
 * @param {ActionParam.PrimitiveType<"string">} faceGroupId
 * @param {ActionParam.PrimitiveType<"string">} label
 */
export interface createFaceGroup extends ActionDefinition<createFaceGroup.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createFaceGroup';
    description: 'Creates a face group for a person recognised in the library.';
    displayName: 'Create Person';
    modifiedEntities: {
      FaceGroup: {
        created: true;
        modified: false;
      };
    };
    parameters: createFaceGroup.ParamsDefinition;
    rid: 'ri.action.create-face-group';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-face-group';

    signatures: createFaceGroup.Signatures;
  };
  apiName: 'createFaceGroup';
  type: 'action';
  unsanitizedApiName: 'create-face-group';
  osdkMetadata: typeof $osdkMetadata;
}

export const createFaceGroup: createFaceGroup = {
  apiName: 'createFaceGroup',
  type: 'action',
  unsanitizedApiName: 'create-face-group',
  osdkMetadata: $osdkMetadata,
};
