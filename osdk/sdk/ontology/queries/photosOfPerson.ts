import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Photo } from '../objects/Photo.js';

export namespace photosOfPerson {
  export interface Signature {
    /**
     * Active photos in which a person (face group) is tagged, newest first.
     */
    (query: photosOfPerson.Parameters): Promise<photosOfPerson.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Person (face group)
     */
    readonly faceGroupId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Photo>;
}

/**
 * Active photos in which a person (face group) is tagged, newest first.
 */
export interface photosOfPerson
  extends QueryDefinition<photosOfPerson.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'photosOfPerson';
    description: 'Active photos in which a person (face group) is tagged, newest first.';
    displayName: 'Photos of a Person';
    rid: 'ri.function-registry.main.function.networkAwaiAppShashin.photosOfPerson';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Person (face group)
       */
      faceGroupId: {
        description: 'Person (face group)';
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
    signature: photosOfPerson.Signature;
  };
  apiName: 'photosOfPerson';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active photos in which a person (face group) is tagged, newest first.
 */
export const photosOfPerson: photosOfPerson = {
  apiName: 'photosOfPerson',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
