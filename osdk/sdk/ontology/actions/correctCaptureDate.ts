import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { PhotoMetadata } from '../objects/PhotoMetadata.js';

export namespace correctCaptureDate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dateSource: {
      displayName: 'DateSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<PhotoMetadata>;
    };
  };

  /**
   * The user sets the capture date of a photo; the date source becomes user.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dateSource: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<PhotoMetadata>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * The user sets the capture date of a photo; the date source becomes user.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: correctCaptureDate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<correctCaptureDate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The user sets the capture date of a photo; the date source becomes user.
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"string">} dateSource
 * @param {ActionParam.ObjectType<PhotoMetadata>} objectToModifyParameter
 */
export interface correctCaptureDate extends ActionDefinition<correctCaptureDate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'correctCaptureDate';
    description: 'The user sets the capture date of a photo; the date source becomes user.';
    displayName: 'Edit Date and Time';
    modifiedEntities: {
      PhotoMetadata: {
        created: false;
        modified: true;
      };
    };
    parameters: correctCaptureDate.ParamsDefinition;
    rid: 'ri.action.correct-capture-date';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'correct-capture-date';

    signatures: correctCaptureDate.Signatures;
  };
  apiName: 'correctCaptureDate';
  type: 'action';
  unsanitizedApiName: 'correct-capture-date';
  osdkMetadata: typeof $osdkMetadata;
}

export const correctCaptureDate: correctCaptureDate = {
  apiName: 'correctCaptureDate',
  type: 'action',
  unsanitizedApiName: 'correct-capture-date',
  osdkMetadata: $osdkMetadata,
};
