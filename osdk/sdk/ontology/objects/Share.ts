import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Photo } from './Photo.js';
import type { Album } from './Album.js';
import type { Person } from './Person.js';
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

export namespace Share {
  export type PropertyKeys =
    | 'albumId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'granteeKind'
    | 'granteePersonId'
    | 'photoId'
    | 'revokedAt'
    | 'sharedAt'
    | 'shareId'
    | 'shareState'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly album: $SingleLinkAccessor<Album>;
    readonly grantee: $SingleLinkAccessor<Person>;
    readonly photo: $SingleLinkAccessor<Photo>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlbumId'
     */
    readonly albumId: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GranteeKind'
     */
    readonly granteeKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GranteePersonId'
     */
    readonly granteePersonId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhotoId'
     */
    readonly photoId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevokedAt'
     */
    readonly revokedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SharedAt'
     */
    readonly sharedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShareId'
     */
    readonly shareId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShareState'
     */
    readonly shareState: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Share, Share.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Share.Props = keyof Share.Props,
  > = $Osdk.Instance<Share, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Share.Props = keyof Share.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Share extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Share';
  primaryKeyApiName: 'shareId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Share.ObjectSet;
    props: Share.Props;
    linksType: Share.Links;
    strictProps: Share.StrictProps;
    requiredProps: 'shareId';
    apiName: 'Share';
    description: 'A photo or album shared with a renrakusaki contact or by link. Creating one is an external transmission gated by the KOTOBA-164 consent rule.';
    displayName: 'Share';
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
      album: $ObjectMetadata.Link<Album, false>;
      grantee: $ObjectMetadata.Link<Person, false>;
      photo: $ObjectMetadata.Link<Photo, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shareId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlbumId'
       */
      albumId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GranteeKind'
       */
      granteeKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GranteePersonId'
       */
      granteePersonId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhotoId'
       */
      photoId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevokedAt'
       */
      revokedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SharedAt'
       */
      sharedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShareId'
       */
      shareId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShareState'
       */
      shareState: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Share';
    status: 'ACTIVE';
    titleProperty: 'shareId';
    type: 'object';
    visibility: undefined;
  };
}

export const Share = {
  type: 'object',
  apiName: 'Share',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shareId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Share',
  },
} satisfies Share & { internalDoNotUseMetadata: { rid: string } } as Share;
