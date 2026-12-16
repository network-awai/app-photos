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

export namespace Edit {
  export type PropertyKeys =
    | 'appliedAt'
    | 'createdAt'
    | 'editId'
    | 'editKind'
    | 'editState'
    | 'egressPermitted'
    | 'executionMode'
    | 'filterName'
    | 'governanceStatus'
    | 'photoId'
    | 'revertedAt'
    | 'rotationDegrees'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly photo: $SingleLinkAccessor<Photo>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppliedAt'
     */
    readonly appliedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EditId'
     */
    readonly editId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EditKind'
     */
    readonly editKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EditState'
     */
    readonly editState: $PropType['string'] | undefined;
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
     *   display name: 'FilterName'
     */
    readonly filterName: $PropType['string'] | undefined;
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
     *   display name: 'RevertedAt'
     */
    readonly revertedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RotationDegrees'
     */
    readonly rotationDegrees: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Edit, Edit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Edit.Props = keyof Edit.Props,
  > = $Osdk.Instance<Edit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Edit.Props = keyof Edit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Edit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Edit';
  primaryKeyApiName: 'editId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Edit.ObjectSet;
    props: Edit.Props;
    linksType: Edit.Links;
    strictProps: Edit.StrictProps;
    requiredProps: 'editId';
    apiName: 'Edit';
    description: 'A non-destructive edit of a photo (orient, crop, filter or adjust) that can be reverted.';
    displayName: 'Edit';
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
    primaryKeyApiName: 'editId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppliedAt'
       */
      appliedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EditId'
       */
      editId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EditKind'
       */
      editKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EditState'
       */
      editState: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FilterName'
       */
      filterName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RevertedAt'
       */
      revertedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RotationDegrees'
       */
      rotationDegrees: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.Edit';
    status: 'ACTIVE';
    titleProperty: 'editId';
    type: 'object';
    visibility: undefined;
  };
}

export const Edit = {
  type: 'object',
  apiName: 'Edit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'editId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Edit',
  },
} satisfies Edit & { internalDoNotUseMetadata: { rid: string } } as Edit;
