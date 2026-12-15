import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantMetadataPermission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilityName: {
      displayName: 'CapabilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    grantStatus: {
      displayName: 'GrantStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Grants or revokes image/metadata capability for an album, including the metadata-only-denied state.
   */
  export interface Params {
    readonly capabilityName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly grantStatus: ActionParam.PrimitiveType<'string'>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grants or revokes image/metadata capability for an album, including the metadata-only-denied state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantMetadataPermission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantMetadataPermission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grants or revokes image/metadata capability for an album, including the metadata-only-denied state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} capabilityName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"string">} grantStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantMetadataPermission extends ActionDefinition<grantMetadataPermission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantMetadataPermission';
    description: 'Grants or revokes image/metadata capability for an album, including the metadata-only-denied state.';
    displayName: 'Grant Metadata Permission';
    modifiedEntities: {
      PermissionGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: grantMetadataPermission.ParamsDefinition;
    rid: 'ri.action.grant-metadata-permission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-metadata-permission';

    signatures: grantMetadataPermission.Signatures;
  };
  apiName: 'grantMetadataPermission';
  type: 'action';
  unsanitizedApiName: 'grant-metadata-permission';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantMetadataPermission: grantMetadataPermission = {
  apiName: 'grantMetadataPermission',
  type: 'action',
  unsanitizedApiName: 'grant-metadata-permission',
  osdkMetadata: $osdkMetadata,
};
