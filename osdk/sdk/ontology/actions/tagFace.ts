import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace tagFace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confirmed: {
      displayName: 'Confirmed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    faceGroupId: {
      displayName: 'FaceGroupId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    faceTagId: {
      displayName: 'FaceTagId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    photoId: {
      displayName: 'PhotoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records that a person's face appears in an active photo.
   */
  export interface Params {
    readonly confirmed: ActionParam.PrimitiveType<'boolean'>;

    readonly faceGroupId: ActionParam.PrimitiveType<'string'>;

    readonly faceTagId: ActionParam.PrimitiveType<'string'>;

    readonly photoId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records that a person's face appears in an active photo.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: tagFace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<tagFace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records that a person's face appears in an active photo.
 * @param {ActionParam.PrimitiveType<"boolean">} confirmed
 * @param {ActionParam.PrimitiveType<"string">} faceGroupId
 * @param {ActionParam.PrimitiveType<"string">} faceTagId
 * @param {ActionParam.PrimitiveType<"string">} photoId
 */
export interface tagFace extends ActionDefinition<tagFace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'tagFace';
    description: "Records that a person's face appears in an active photo.";
    displayName: 'Tag Face';
    modifiedEntities: {
      FaceTag: {
        created: true;
        modified: false;
      };
    };
    parameters: tagFace.ParamsDefinition;
    rid: 'ri.action.tag-face';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'tag-face';

    signatures: tagFace.Signatures;
  };
  apiName: 'tagFace';
  type: 'action';
  unsanitizedApiName: 'tag-face';
  osdkMetadata: typeof $osdkMetadata;
}

export const tagFace: tagFace = {
  apiName: 'tagFace',
  type: 'action',
  unsanitizedApiName: 'tag-face',
  osdkMetadata: $osdkMetadata,
};
