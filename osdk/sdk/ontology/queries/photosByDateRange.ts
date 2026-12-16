import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Photo } from '../objects/Photo.js';

export namespace photosByDateRange {
  export interface Signature {
    /**
     * Active photos captured at or after start and before end, newest first.
     */
    (query: photosByDateRange.Parameters): Promise<photosByDateRange.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Exclusive end
     */
    readonly end: QueryParam.PrimitiveType<'timestamp'>;

    /**
     *   description: Inclusive start
     */
    readonly start: QueryParam.PrimitiveType<'timestamp'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Photo>;
}

/**
 * Active photos captured at or after start and before end, newest first.
 */
export interface photosByDateRange
  extends QueryDefinition<photosByDateRange.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'photosByDateRange';
    description: 'Active photos captured at or after start and before end, newest first.';
    displayName: 'Photos by Date Range';
    rid: 'ri.function-registry.main.function.networkAwaiAppShashin.photosByDateRange';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Exclusive end
       */
      end: {
        description: 'Exclusive end';
        nullable: false;
        type: 'timestamp';
      };
      /**
       *   description: Inclusive start
       */
      start: {
        description: 'Inclusive start';
        nullable: false;
        type: 'timestamp';
      };
    };
    output: {
      nullable: false;
      objectSet: 'Photo';
      type: 'objectSet';
      __OsdkTargetType?: Photo;
    };
    signature: photosByDateRange.Signature;
  };
  apiName: 'photosByDateRange';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active photos captured at or after start and before end, newest first.
 */
export const photosByDateRange: photosByDateRange = {
  apiName: 'photosByDateRange',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
