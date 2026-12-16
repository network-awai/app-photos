import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractPhotoMetadata {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cameraMake: {
      displayName: 'CameraMake';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cameraModel: {
      displayName: 'CameraModel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    exifOrientation: {
      displayName: 'ExifOrientation';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    hasLocation: {
      displayName: 'HasLocation';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    metadataId: {
      displayName: 'MetadataId';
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
   * Records the metadata read from a photo and where its capture date came from.
   */
  export interface Params {
    readonly cameraMake?: ActionParam.PrimitiveType<'string'> | null;

    readonly cameraModel?: ActionParam.PrimitiveType<'string'> | null;

    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dateSource: ActionParam.PrimitiveType<'string'>;

    readonly exifOrientation: ActionParam.PrimitiveType<'integer'>;

    readonly hasLocation: ActionParam.PrimitiveType<'boolean'>;

    readonly metadataId: ActionParam.PrimitiveType<'string'>;

    readonly photoId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the metadata read from a photo and where its capture date came from.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractPhotoMetadata.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractPhotoMetadata.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the metadata read from a photo and where its capture date came from.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cameraMake]
 * @param {ActionParam.PrimitiveType<"string">} [cameraModel]
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"string">} dateSource
 * @param {ActionParam.PrimitiveType<"integer">} exifOrientation
 * @param {ActionParam.PrimitiveType<"boolean">} hasLocation
 * @param {ActionParam.PrimitiveType<"string">} metadataId
 * @param {ActionParam.PrimitiveType<"string">} photoId
 */
export interface extractPhotoMetadata extends ActionDefinition<extractPhotoMetadata.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractPhotoMetadata';
    description: 'Records the metadata read from a photo and where its capture date came from.';
    displayName: 'Extract Photo Metadata';
    modifiedEntities: {
      PhotoMetadata: {
        created: true;
        modified: false;
      };
    };
    parameters: extractPhotoMetadata.ParamsDefinition;
    rid: 'ri.action.extract-photo-metadata';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-photo-metadata';

    signatures: extractPhotoMetadata.Signatures;
  };
  apiName: 'extractPhotoMetadata';
  type: 'action';
  unsanitizedApiName: 'extract-photo-metadata';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractPhotoMetadata: extractPhotoMetadata = {
  apiName: 'extractPhotoMetadata',
  type: 'action',
  unsanitizedApiName: 'extract-photo-metadata',
  osdkMetadata: $osdkMetadata,
};
