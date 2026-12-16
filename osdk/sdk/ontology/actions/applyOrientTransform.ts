import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyOrientTransform {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedAt: {
      displayName: 'AppliedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceOrientation: {
      displayName: 'SourceOrientation';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    targetOrientation: {
      displayName: 'TargetOrientation';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Executes the photos_orient WASM module to correct image orientation, recording the validation digest and execution mode.
   */
  export interface Params {
    readonly appliedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceOrientation: ActionParam.PrimitiveType<'integer'>;

    readonly targetOrientation: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the photos_orient WASM module to correct image orientation, recording the validation digest and execution mode.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyOrientTransform.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyOrientTransform.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the photos_orient WASM module to correct image orientation, recording the validation digest and execution mode.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appliedAt
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} sourceOrientation
 * @param {ActionParam.PrimitiveType<"integer">} targetOrientation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyOrientTransform extends ActionDefinition<applyOrientTransform.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyOrientTransform';
    description: 'Executes the photos_orient WASM module to correct image orientation, recording the validation digest and execution mode.';
    displayName: 'Apply Orient Transform';
    modifiedEntities: {
      OrientTransform: {
        created: true;
        modified: false;
      };
    };
    parameters: applyOrientTransform.ParamsDefinition;
    rid: 'ri.action.apply-orient-transform';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-orient-transform';

    signatures: applyOrientTransform.Signatures;
  };
  apiName: 'applyOrientTransform';
  type: 'action';
  unsanitizedApiName: 'apply-orient-transform';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyOrientTransform: applyOrientTransform = {
  apiName: 'applyOrientTransform',
  type: 'action',
  unsanitizedApiName: 'apply-orient-transform',
  osdkMetadata: $osdkMetadata,
};
