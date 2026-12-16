import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { FaceGroup } from '../objects/FaceGroup.js';

export namespace hideFaceGroup {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    isHidden: {
      displayName: 'IsHidden';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<FaceGroup>;
    };
  };

  /**
   * Hides a person from the People view, or shows them again.
   */
  export interface Params {
    readonly isHidden: ActionParam.PrimitiveType<'boolean'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<FaceGroup>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Hides a person from the People view, or shows them again.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: hideFaceGroup.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<hideFaceGroup.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Hides a person from the People view, or shows them again.
 * @param {ActionParam.PrimitiveType<"boolean">} isHidden
 * @param {ActionParam.ObjectType<FaceGroup>} objectToModifyParameter
 */
export interface hideFaceGroup extends ActionDefinition<hideFaceGroup.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'hideFaceGroup';
    description: 'Hides a person from the People view, or shows them again.';
    displayName: 'Hide or Show Person';
    modifiedEntities: {
      FaceGroup: {
        created: false;
        modified: true;
      };
    };
    parameters: hideFaceGroup.ParamsDefinition;
    rid: 'ri.action.hide-face-group';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'hide-face-group';

    signatures: hideFaceGroup.Signatures;
  };
  apiName: 'hideFaceGroup';
  type: 'action';
  unsanitizedApiName: 'hide-face-group';
  osdkMetadata: typeof $osdkMetadata;
}

export const hideFaceGroup: hideFaceGroup = {
  apiName: 'hideFaceGroup',
  type: 'action',
  unsanitizedApiName: 'hide-face-group',
  osdkMetadata: $osdkMetadata,
};
