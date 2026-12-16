import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Photo } from '../objects/Photo.js';

export namespace albumContents {
  export interface Signature {
    /**
     * Active photos in an album, in album order.
     */
    (query: albumContents.Parameters): Promise<albumContents.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Album to open
     */
    readonly albumId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Photo>;
}

/**
 * Active photos in an album, in album order.
 */
export interface albumContents extends QueryDefinition<albumContents.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'albumContents';
    description: 'Active photos in an album, in album order.';
    displayName: 'Album Contents';
    rid: 'ri.function-registry.main.function.networkAwaiAppShashin.albumContents';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Album to open
       */
      albumId: {
        description: 'Album to open';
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
    signature: albumContents.Signature;
  };
  apiName: 'albumContents';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active photos in an album, in album order.
 */
export const albumContents: albumContents = {
  apiName: 'albumContents',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
