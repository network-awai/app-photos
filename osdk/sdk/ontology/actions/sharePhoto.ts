import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sharePhoto {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actor: {
      displayName: 'Actor';
      multiplicity: false;
      nullable: true;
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
    photoId: {
      displayName: 'PhotoId';
      multiplicity: false;
      nullable: false;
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
   * Shares an active photo with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).
   */
  export interface Params {
    readonly actor?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentReceiptId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly granteeKind: ActionParam.PrimitiveType<'string'>;

    readonly granteePersonId?: ActionParam.PrimitiveType<'string'> | null;

    readonly photoId: ActionParam.PrimitiveType<'string'>;

    readonly sharedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly shareId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Shares an active photo with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sharePhoto.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sharePhoto.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Shares an active photo with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actor]
 * @param {ActionParam.PrimitiveType<"string">} [consentReceiptId]
 * @param {ActionParam.PrimitiveType<"string">} [consentScope]
 * @param {ActionParam.PrimitiveType<"string">} granteeKind
 * @param {ActionParam.PrimitiveType<"string">} [granteePersonId]
 * @param {ActionParam.PrimitiveType<"string">} photoId
 * @param {ActionParam.PrimitiveType<"timestamp">} sharedAt
 * @param {ActionParam.PrimitiveType<"string">} shareId
 */
export interface sharePhoto extends ActionDefinition<sharePhoto.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sharePhoto';
    description: 'Shares an active photo with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).';
    displayName: 'Share Photo';
    modifiedEntities: {
      Share: {
        created: true;
        modified: false;
      };
    };
    parameters: sharePhoto.ParamsDefinition;
    rid: 'ri.action.share-photo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'share-photo';

    signatures: sharePhoto.Signatures;
  };
  apiName: 'sharePhoto';
  type: 'action';
  unsanitizedApiName: 'share-photo';
  osdkMetadata: typeof $osdkMetadata;
}

export const sharePhoto: sharePhoto = {
  apiName: 'sharePhoto',
  type: 'action',
  unsanitizedApiName: 'share-photo',
  osdkMetadata: $osdkMetadata,
};
