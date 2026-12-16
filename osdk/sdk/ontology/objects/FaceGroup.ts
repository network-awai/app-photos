import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Person } from './Person.js';
import type { FaceTag } from './FaceTag.js';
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

export namespace FaceGroup {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'faceGroupId'
    | 'governanceStatus'
    | 'isHidden'
    | 'label'
    | 'renrakusakiPersonId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contact: $SingleLinkAccessor<Person>;
    readonly faceTags: FaceTag.ObjectSet;
  }

  export interface Props {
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
    readonly faceGroupId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHidden'
     */
    readonly isHidden: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Label'
     */
    readonly label: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RenrakusakiPersonId'
     */
    readonly renrakusakiPersonId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FaceGroup, FaceGroup.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FaceGroup.Props = keyof FaceGroup.Props,
  > = $Osdk.Instance<FaceGroup, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FaceGroup.Props = keyof FaceGroup.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FaceGroup extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FaceGroup';
  primaryKeyApiName: 'faceGroupId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FaceGroup.ObjectSet;
    props: FaceGroup.Props;
    linksType: FaceGroup.Links;
    strictProps: FaceGroup.StrictProps;
    requiredProps: 'faceGroupId';
    apiName: 'FaceGroup';
    description: 'A group of faces the library recognises as one person, optionally linked to a renrakusaki contact.';
    displayName: 'Person';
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
      contact: $ObjectMetadata.Link<Person, false>;
      faceTags: $ObjectMetadata.Link<FaceTag, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'faceGroupId';
    primaryKeyType: 'string';
    properties: {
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
      faceGroupId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHidden'
       */
      isHidden: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Label'
       */
      label: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RenrakusakiPersonId'
       */
      renrakusakiPersonId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FaceGroup';
    status: 'ACTIVE';
    titleProperty: 'label';
    type: 'object';
    visibility: undefined;
  };
}

export const FaceGroup = {
  type: 'object',
  apiName: 'FaceGroup',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'faceGroupId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FaceGroup',
  },
} satisfies FaceGroup & { internalDoNotUseMetadata: { rid: string } } as FaceGroup;
