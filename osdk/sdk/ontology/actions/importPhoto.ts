import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace importPhoto {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    contentSha256: {
      displayName: 'ContentSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fileName: {
      displayName: 'FileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    heightPx: {
      displayName: 'HeightPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    hozonFileId: {
      displayName: 'HozonFileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mediaKind: {
      displayName: 'MediaKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mimeType: {
      displayName: 'MimeType';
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
    sizeBytes: {
      displayName: 'SizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'long';
    };
    widthPx: {
      displayName: 'WidthPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Adds a photo or video whose bytes are already an Awai Drive (hozon) File.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly contentSha256: ActionParam.PrimitiveType<'string'>;

    readonly fileName: ActionParam.PrimitiveType<'string'>;

    readonly heightPx: ActionParam.PrimitiveType<'integer'>;

    readonly hozonFileId: ActionParam.PrimitiveType<'string'>;

    readonly mediaKind: ActionParam.PrimitiveType<'string'>;

    readonly mimeType: ActionParam.PrimitiveType<'string'>;

    readonly photoId: ActionParam.PrimitiveType<'string'>;

    readonly sizeBytes: ActionParam.PrimitiveType<'long'>;

    readonly widthPx: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a photo or video whose bytes are already an Awai Drive (hozon) File.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: importPhoto.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<importPhoto.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a photo or video whose bytes are already an Awai Drive (hozon) File.
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"string">} contentSha256
 * @param {ActionParam.PrimitiveType<"string">} fileName
 * @param {ActionParam.PrimitiveType<"integer">} heightPx
 * @param {ActionParam.PrimitiveType<"string">} hozonFileId
 * @param {ActionParam.PrimitiveType<"string">} mediaKind
 * @param {ActionParam.PrimitiveType<"string">} mimeType
 * @param {ActionParam.PrimitiveType<"string">} photoId
 * @param {ActionParam.PrimitiveType<"long">} sizeBytes
 * @param {ActionParam.PrimitiveType<"integer">} widthPx
 */
export interface importPhoto extends ActionDefinition<importPhoto.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'importPhoto';
    description: 'Adds a photo or video whose bytes are already an Awai Drive (hozon) File.';
    displayName: 'Import Photo';
    modifiedEntities: {
      Photo: {
        created: true;
        modified: false;
      };
    };
    parameters: importPhoto.ParamsDefinition;
    rid: 'ri.action.import-photo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'import-photo';

    signatures: importPhoto.Signatures;
  };
  apiName: 'importPhoto';
  type: 'action';
  unsanitizedApiName: 'import-photo';
  osdkMetadata: typeof $osdkMetadata;
}

export const importPhoto: importPhoto = {
  apiName: 'importPhoto',
  type: 'action',
  unsanitizedApiName: 'import-photo',
  osdkMetadata: $osdkMetadata,
};
