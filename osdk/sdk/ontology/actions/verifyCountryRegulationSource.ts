import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCountryRegulationSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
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
    regulationCode: {
      displayName: 'RegulationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulationTitle: {
      displayName: 'RegulationTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulationType: {
      displayName: 'RegulationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Fetch and verify the authoritative source URL for a regulation, updating retrievedAt and confirming the regulation is in force.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly regulationCode: ActionParam.PrimitiveType<'string'>;

    readonly regulationTitle: ActionParam.PrimitiveType<'string'>;

    readonly regulationType: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Fetch and verify the authoritative source URL for a regulation, updating retrievedAt and confirming the regulation is in force.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCountryRegulationSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCountryRegulationSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Fetch and verify the authoritative source URL for a regulation, updating retrievedAt and confirming the regulation is in force.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} regulationCode
 * @param {ActionParam.PrimitiveType<"string">} regulationTitle
 * @param {ActionParam.PrimitiveType<"string">} regulationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyCountryRegulationSource extends ActionDefinition<verifyCountryRegulationSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCountryRegulationSource';
    description: 'Fetch and verify the authoritative source URL for a regulation, updating retrievedAt and confirming the regulation is in force.';
    displayName: 'Verify Country Regulation Source';
    modifiedEntities: {
      MarketEntryRegulation: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCountryRegulationSource.ParamsDefinition;
    rid: 'ri.action.verify-country-regulation-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-country-regulation-source';

    signatures: verifyCountryRegulationSource.Signatures;
  };
  apiName: 'verifyCountryRegulationSource';
  type: 'action';
  unsanitizedApiName: 'verify-country-regulation-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCountryRegulationSource: verifyCountryRegulationSource = {
  apiName: 'verifyCountryRegulationSource',
  type: 'action',
  unsanitizedApiName: 'verify-country-regulation-source',
  osdkMetadata: $osdkMetadata,
};
