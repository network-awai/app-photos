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
      nullable: false;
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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    focalLengthMm: {
      displayName: 'FocalLengthMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isoSpeed: {
      displayName: 'IsoSpeed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    timeSource: {
      displayName: 'TimeSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Reads EXIF metadata from a photo file, recording the time source used (exif vs file-modified fallback).
   */
  export interface Params {
    readonly cameraMake: ActionParam.PrimitiveType<'string'>;

    readonly cameraModel?: ActionParam.PrimitiveType<'string'> | null;

    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly focalLengthMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isoSpeed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly timeSource: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reads EXIF metadata from a photo file, recording the time source used (exif vs file-modified fallback).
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
 * Reads EXIF metadata from a photo file, recording the time source used (exif vs file-modified fallback).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cameraMake
 * @param {ActionParam.PrimitiveType<"string">} [cameraModel]
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [focalLengthMm]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [isoSpeed]
 * @param {ActionParam.PrimitiveType<"string">} timeSource
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractPhotoMetadata extends ActionDefinition<extractPhotoMetadata.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractPhotoMetadata';
    description: 'Reads EXIF metadata from a photo file, recording the time source used (exif vs file-modified fallback).';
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
