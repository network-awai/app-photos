import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace shareAlbum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actor: {
      displayName: 'Actor';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    albumId: {
      displayName: 'AlbumId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentReceiptId: {
      displayName: 'ConsentReceiptId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentScope: {
      displayName: 'ConsentScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    granteeKind: {
      displayName: 'GranteeKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    granteePersonId: {
      displayName: 'GranteePersonId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sharedAt: {
      displayName: 'SharedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shareId: {
      displayName: 'ShareId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Shares an album with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).
   */
  export interface Params {
    readonly actor?: ActionParam.PrimitiveType<'string'> | null;

    readonly albumId: ActionParam.PrimitiveType<'string'>;

    readonly consentReceiptId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly granteeKind: ActionParam.PrimitiveType<'string'>;

    readonly granteePersonId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sharedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly shareId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Shares an album with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: shareAlbum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<shareAlbum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Shares an album with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actor]
 * @param {ActionParam.PrimitiveType<"string">} albumId
 * @param {ActionParam.PrimitiveType<"string">} [consentReceiptId]
 * @param {ActionParam.PrimitiveType<"string">} [consentScope]
 * @param {ActionParam.PrimitiveType<"string">} granteeKind
 * @param {ActionParam.PrimitiveType<"string">} [granteePersonId]
 * @param {ActionParam.PrimitiveType<"timestamp">} sharedAt
 * @param {ActionParam.PrimitiveType<"string">} shareId
 */
export interface shareAlbum extends ActionDefinition<shareAlbum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'shareAlbum';
    description: 'Shares an album with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).';
    displayName: 'Share Album';
    modifiedEntities: {
      Share: {
        created: true;
        modified: false;
      };
    };
    parameters: shareAlbum.ParamsDefinition;
    rid: 'ri.action.share-album';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'share-album';

    signatures: shareAlbum.Signatures;
  };
  apiName: 'shareAlbum';
  type: 'action';
  unsanitizedApiName: 'share-album';
  osdkMetadata: typeof $osdkMetadata;
}

export const shareAlbum: shareAlbum = {
  apiName: 'shareAlbum',
  type: 'action',
  unsanitizedApiName: 'share-album',
  osdkMetadata: $osdkMetadata,
};
