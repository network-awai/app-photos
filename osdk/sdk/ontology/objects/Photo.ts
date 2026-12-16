import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { File } from './File.js';
import type { PhotoMetadata } from './PhotoMetadata.js';
import type { AlbumItem } from './AlbumItem.js';
import type { Album } from './Album.js';
import type { FaceTag } from './FaceTag.js';
import type { Share } from './Share.js';
import type { Edit } from './Edit.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace Photo {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'capturedAt'
    | 'contentSha256'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'favoritedAt'
    | 'fileName'
    | 'governanceStatus'
    | 'heightPx'
    | 'hozonFileId'
    | 'isFavorite'
    | 'lifecycleState'
    | 'mediaKind'
    | 'mimeType'
    | 'photoId'
    | 'repositoryAnchorId'
    | 'sizeBytes'
    | 'trashedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'widthPx';

  export interface Links {
    readonly albumItems: AlbumItem.ObjectSet;
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly coverOfAlbums: Album.ObjectSet;
    readonly edits: Edit.ObjectSet;
    readonly faceTags: FaceTag.ObjectSet;
    readonly hozonFile: $SingleLinkAccessor<File>;
    readonly metadata: PhotoMetadata.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly shares: Share.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapturedAt'
     */
    readonly capturedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentSha256'
     */
    readonly contentSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FavoritedAt'
     */
    readonly favoritedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FileName'
     */
    readonly fileName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeightPx'
     */
    readonly heightPx: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HozonFileId'
     */
    readonly hozonFileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFavorite'
     */
    readonly isFavorite: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleState'
     */
    readonly lifecycleState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MediaKind'
     */
    readonly mediaKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MimeType'
     */
    readonly mimeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhotoId'
     */
    readonly photoId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SizeBytes'
     */
    readonly sizeBytes: $PropType['long'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrashedAt'
     */
    readonly trashedAt: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WidthPx'
     */
    readonly widthPx: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Photo, Photo.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Photo.Props = keyof Photo.Props,
  > = $Osdk.Instance<Photo, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Photo.Props = keyof Photo.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Photo extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Photo';
  primaryKeyApiName: 'photoId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Photo.ObjectSet;
    props: Photo.Props;
    linksType: Photo.Links;
    strictProps: Photo.StrictProps;
    requiredProps: 'photoId';
    apiName: 'Photo';
    description: 'A photo or video in the library. Its bytes are an Awai Drive (hozon) File; favorite and trash state live here.';
    displayName: 'Photo';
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
      albumItems: $ObjectMetadata.Link<AlbumItem, true>;
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      coverOfAlbums: $ObjectMetadata.Link<Album, true>;
      edits: $ObjectMetadata.Link<Edit, true>;
      faceTags: $ObjectMetadata.Link<FaceTag, true>;
      hozonFile: $ObjectMetadata.Link<File, false>;
      metadata: $ObjectMetadata.Link<PhotoMetadata, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      shares: $ObjectMetadata.Link<Share, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'photoId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapturedAt'
       */
      capturedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentSha256'
       */
      contentSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FavoritedAt'
       */
      favoritedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FileName'
       */
      fileName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeightPx'
       */
      heightPx: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HozonFileId'
       */
      hozonFileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFavorite'
       */
      isFavorite: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleState'
       */
      lifecycleState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MediaKind'
       */
      mediaKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MimeType'
       */
      mimeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhotoId'
       */
      photoId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SizeBytes'
       */
      sizeBytes: $PropertyDef<'long', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrashedAt'
       */
      trashedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WidthPx'
       */
      widthPx: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.Photo';
    status: 'ACTIVE';
    titleProperty: 'fileName';
    type: 'object';
    visibility: undefined;
  };
}

export const Photo = {
  type: 'object',
  apiName: 'Photo',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'photoId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Photo',
  },
} satisfies Photo & { internalDoNotUseMetadata: { rid: string } } as Photo;
