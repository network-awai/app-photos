import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Photo } from './Photo.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PhotoMetadata {
  export type PropertyKeys =
    | 'cameraMake'
    | 'cameraModel'
    | 'capturedAt'
    | 'createdAt'
    | 'dateSource'
    | 'egressPermitted'
    | 'executionMode'
    | 'exifOrientation'
    | 'governanceStatus'
    | 'hasLocation'
    | 'metadataId'
    | 'photoId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly photo: $SingleLinkAccessor<Photo>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CameraMake'
     */
    readonly cameraMake: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CameraModel'
     */
    readonly cameraModel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapturedAt'
     */
    readonly capturedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DateSource'
     */
    readonly dateSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExifOrientation'
     */
    readonly exifOrientation: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasLocation'
     */
    readonly hasLocation: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MetadataId'
     */
    readonly metadataId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PhotoId'
     */
    readonly photoId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PhotoMetadata, PhotoMetadata.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhotoMetadata.Props = keyof PhotoMetadata.Props,
  > = $Osdk.Instance<PhotoMetadata, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhotoMetadata.Props = keyof PhotoMetadata.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PhotoMetadata extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PhotoMetadata';
  primaryKeyApiName: 'metadataId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PhotoMetadata.ObjectSet;
    props: PhotoMetadata.Props;
    linksType: PhotoMetadata.Links;
    strictProps: PhotoMetadata.StrictProps;
    requiredProps: 'metadataId';
    apiName: 'PhotoMetadata';
    description: 'EXIF-derived metadata of one photo, with where its capture date came from (EXIF, file time, fallback or the user).';
    displayName: 'Photo Metadata';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      photo: $ObjectMetadata.Link<Photo, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'metadataId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CameraMake'
       */
      cameraMake: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CameraModel'
       */
      cameraModel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapturedAt'
       */
      capturedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DateSource'
       */
      dateSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExifOrientation'
       */
      exifOrientation: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasLocation'
       */
      hasLocation: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MetadataId'
       */
      metadataId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhotoId'
       */
      photoId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PhotoMetadata';
    status: 'ACTIVE';
    titleProperty: 'metadataId';
    type: 'object';
    visibility: undefined;
  };
}

export const PhotoMetadata = {
  type: 'object',
  apiName: 'PhotoMetadata',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'metadataId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PhotoMetadata',
  },
} satisfies PhotoMetadata & { internalDoNotUseMetadata: { rid: string } } as PhotoMetadata;
