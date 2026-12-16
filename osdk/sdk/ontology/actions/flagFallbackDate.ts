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

export namespace flagFallbackDate {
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
   * Marks a capture date as a fallback because the EXIF date was missing or invalid.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dateSource: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<PhotoMetadata>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a capture date as a fallback because the EXIF date was missing or invalid.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagFallbackDate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagFallbackDate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a capture date as a fallback because the EXIF date was missing or invalid.
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"string">} dateSource
 * @param {ActionParam.ObjectType<PhotoMetadata>} objectToModifyParameter
 */
export interface flagFallbackDate extends ActionDefinition<flagFallbackDate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagFallbackDate';
    description: 'Marks a capture date as a fallback because the EXIF date was missing or invalid.';
    displayName: 'Flag Fallback Date';
    modifiedEntities: {
      PhotoMetadata: {
        created: false;
        modified: true;
      };
    };
    parameters: flagFallbackDate.ParamsDefinition;
    rid: 'ri.action.flag-fallback-date';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-fallback-date';

    signatures: flagFallbackDate.Signatures;
  };
  apiName: 'flagFallbackDate';
  type: 'action';
  unsanitizedApiName: 'flag-fallback-date';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagFallbackDate: flagFallbackDate = {
  apiName: 'flagFallbackDate',
  type: 'action',
  unsanitizedApiName: 'flag-fallback-date',
  osdkMetadata: $osdkMetadata,
};
