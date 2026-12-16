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

export namespace linkFaceGroupToPerson {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<FaceGroup>;
    };
    renrakusakiPersonId: {
      displayName: 'RenrakusakiPersonId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Links a face group to a renrakusaki Person.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<FaceGroup>;

    readonly renrakusakiPersonId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a face group to a renrakusaki Person.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkFaceGroupToPerson.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkFaceGroupToPerson.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a face group to a renrakusaki Person.
 * @param {ActionParam.ObjectType<FaceGroup>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} renrakusakiPersonId
 */
export interface linkFaceGroupToPerson extends ActionDefinition<linkFaceGroupToPerson.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkFaceGroupToPerson';
    description: 'Links a face group to a renrakusaki Person.';
    displayName: 'Link Person to Contact';
    modifiedEntities: {
      FaceGroup: {
        created: false;
        modified: true;
      };
    };
    parameters: linkFaceGroupToPerson.ParamsDefinition;
    rid: 'ri.action.link-face-group-to-person';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-face-group-to-person';

    signatures: linkFaceGroupToPerson.Signatures;
  };
  apiName: 'linkFaceGroupToPerson';
  type: 'action';
  unsanitizedApiName: 'link-face-group-to-person';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkFaceGroupToPerson: linkFaceGroupToPerson = {
  apiName: 'linkFaceGroupToPerson',
  type: 'action',
  unsanitizedApiName: 'link-face-group-to-person',
  osdkMetadata: $osdkMetadata,
};
