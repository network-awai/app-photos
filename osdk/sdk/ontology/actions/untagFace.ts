import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { FaceTag } from '../objects/FaceTag.js';

export namespace untagFace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<FaceTag>;
    };
  };

  /**
   * Removes a face tag that was wrong.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<FaceTag>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes a face tag that was wrong.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: untagFace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<untagFace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Removes a face tag that was wrong.
 * @param {ActionParam.ObjectType<FaceTag>} objectToDeleteParameter
 */
export interface untagFace extends ActionDefinition<untagFace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'untagFace';
    description: 'Removes a face tag that was wrong.';
    displayName: 'Remove Face Tag';
    modifiedEntities: {};
    parameters: untagFace.ParamsDefinition;
    rid: 'ri.action.untag-face';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'untag-face';

    signatures: untagFace.Signatures;
  };
  apiName: 'untagFace';
  type: 'action';
  unsanitizedApiName: 'untag-face';
  osdkMetadata: typeof $osdkMetadata;
}

export const untagFace: untagFace = {
  apiName: 'untagFace',
  type: 'action',
  unsanitizedApiName: 'untag-face',
  osdkMetadata: $osdkMetadata,
};
