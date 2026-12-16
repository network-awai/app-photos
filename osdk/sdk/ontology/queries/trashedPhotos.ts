import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Photo } from '../objects/Photo.js';

export namespace trashedPhotos {
  export interface Signature {
    /**
     * Photos in the trash, most recently trashed first.
     */
    (): Promise<trashedPhotos.ReturnType>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Photo>;
}

/**
 * Photos in the trash, most recently trashed first.
 */
export interface trashedPhotos extends QueryDefinition<trashedPhotos.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'trashedPhotos';
    description: 'Photos in the trash, most recently trashed first.';
    displayName: 'Trash';
    rid: 'ri.function-registry.main.function.networkAwaiAppShashin.trashedPhotos';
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
    signature: trashedPhotos.Signature;
  };
  apiName: 'trashedPhotos';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Photos in the trash, most recently trashed first.
 */
export const trashedPhotos: trashedPhotos = {
  apiName: 'trashedPhotos',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
