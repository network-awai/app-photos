import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Photo } from '../objects/Photo.js';

export namespace photosOfContact {
  export interface Signature {
    /**
     * Active photos of the face groups linked to a renrakusaki Person, newest first.
     */
    (query: photosOfContact.Parameters): Promise<photosOfContact.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: renrakusaki Person primary key
     */
    readonly personId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Photo>;
}

/**
 * Active photos of the face groups linked to a renrakusaki Person, newest first.
 */
export interface photosOfContact
  extends QueryDefinition<photosOfContact.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'photosOfContact';
    description: 'Active photos of the face groups linked to a renrakusaki Person, newest first.';
    displayName: 'Photos of a Contact';
    rid: 'ri.function-registry.main.function.networkAwaiAppShashin.photosOfContact';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: renrakusaki Person primary key
       */
      personId: {
        description: 'renrakusaki Person primary key';
        nullable: false;
        type: 'string';
      };
    };
    output: {
      nullable: false;
      objectSet: 'Photo';
      type: 'objectSet';
      __OsdkTargetType?: Photo;
    };
    signature: photosOfContact.Signature;
  };
  apiName: 'photosOfContact';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active photos of the face groups linked to a renrakusaki Person, newest first.
 */
export const photosOfContact: photosOfContact = {
  apiName: 'photosOfContact',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
