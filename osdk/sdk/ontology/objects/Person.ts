import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FaceGroup } from './FaceGroup.js';
import type { Share } from './Share.js';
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

export namespace Person {
  export type PropertyKeys = 'personId';

  export interface Links {
    readonly shashinFaceGroups: FaceGroup.ObjectSet;
    readonly shashinSharesReceived: Share.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     */
    readonly personId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Person, Person.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Person.Props = keyof Person.Props,
  > = $Osdk.Instance<Person, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Person.Props = keyof Person.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Person extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'renrakusaki.Person';
  primaryKeyApiName: 'personId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Person.ObjectSet;
    props: Person.Props;
    linksType: Person.Links;
    strictProps: Person.StrictProps;
    requiredProps: 'personId';
    apiName: 'renrakusaki.Person';
    description: undefined;
    displayName: 'Renrakusaki Person';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      shashinFaceGroups: $ObjectMetadata.Link<FaceGroup, true>;
      shashinSharesReceived: $ObjectMetadata.Link<Share, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'personId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       */
      personId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.renrakusaki.Person';
    status: 'ACTIVE';
    titleProperty: 'personId';
    type: 'object';
    visibility: undefined;
  };
}

export const Person = {
  type: 'object',
  apiName: 'renrakusaki.Person',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'personId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.renrakusaki.Person',
  },
} satisfies Person & { internalDoNotUseMetadata: { rid: string } } as Person;
