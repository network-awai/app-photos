import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Photo } from '../objects/Photo.js';

export namespace favoritePhotos {
  export interface Signature {
    /**
     * Active favorite photos, most recently favorited first.
     */
    (): Promise<favoritePhotos.ReturnType>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Photo>;
}

/**
 * Active favorite photos, most recently favorited first.
 */
export interface favoritePhotos
  extends QueryDefinition<favoritePhotos.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'favoritePhotos';
    description: 'Active favorite photos, most recently favorited first.';
    displayName: 'Favorites';
    rid: 'ri.function-registry.main.function.networkAwaiAppShashin.favoritePhotos';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {};
    output: {
      nullable: false;
      objectSet: 'Photo';
      type: 'objectSet';
      __OsdkTargetType?: Photo;
    };
    signature: favoritePhotos.Signature;
  };
  apiName: 'favoritePhotos';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active favorite photos, most recently favorited first.
 */
export const favoritePhotos: favoritePhotos = {
  apiName: 'favoritePhotos',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
