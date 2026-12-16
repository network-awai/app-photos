import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FaceGroup } from './FaceGroup.js';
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

export namespace FaceTag {
  export type PropertyKeys =
    | 'confirmed'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'faceGroupId'
    | 'faceTagId'
    | 'governanceStatus'
    | 'photoId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly faceGroup: $SingleLinkAccessor<FaceGroup>;
    readonly photo: $SingleLinkAccessor<Photo>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Confirmed'
     */
    readonly confirmed: $PropType['boolean'] | undefined;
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
     *   display name: 'FaceGroupId'
     */
    readonly faceGroupId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FaceTagId'
     */
    readonly faceTagId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FaceTag, FaceTag.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FaceTag.Props = keyof FaceTag.Props,
  > = $Osdk.Instance<FaceTag, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FaceTag.Props = keyof FaceTag.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FaceTag extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FaceTag';
  primaryKeyApiName: 'faceTagId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FaceTag.ObjectSet;
    props: FaceTag.Props;
    linksType: FaceTag.Links;
    strictProps: FaceTag.StrictProps;
    requiredProps: 'faceTagId';
    apiName: 'FaceTag';
    description: 'One face of a person (face group) found in one photo.';
    displayName: 'Face Tag';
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
      faceGroup: $ObjectMetadata.Link<FaceGroup, false>;
      photo: $ObjectMetadata.Link<Photo, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'faceTagId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Confirmed'
       */
      confirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'FaceGroupId'
       */
      faceGroupId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FaceTagId'
       */
      faceTagId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FaceTag';
    status: 'ACTIVE';
    titleProperty: 'faceTagId';
    type: 'object';
    visibility: undefined;
  };
}

export const FaceTag = {
  type: 'object',
  apiName: 'FaceTag',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'faceTagId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FaceTag',
  },
} satisfies FaceTag & { internalDoNotUseMetadata: { rid: string } } as FaceTag;
