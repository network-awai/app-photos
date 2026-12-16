import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPhotoAlbum = defineObject({
  apiName: "PhotoAlbum",
  displayName: "Photo Album",
  pluralDisplayName: "Photo Albums",
  description: "A user-created album that groups photo files and their extracted metadata into a browsable collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    albumName: str(),
    isArchived: bool(),
    photoCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhotoFile = defineObject({
  apiName: "PhotoFile",
  displayName: "Photo File",
  pluralDisplayName: "Photo Files",
  description: "An individual image file discovered via fs/browse, representing the raw artifact before metadata extraction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    fileSizeBytes: int(),
    fileModifiedAt: ts(),
    isMetadataDenied: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhotoMetadata = defineObject({
  apiName: "PhotoMetadata",
  displayName: "Photo Metadata",
  pluralDisplayName: "Photo Metadatas",
  description: "EXIF-derived metadata record extracted from a photo file, including capture time and orientation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capturedAt: ts(),
    timeSource: str(),
    isFallbackDate: bool(),
    orientationDegrees: int(),
    cameraMake: str(),
    cameraModel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrientTransform = defineObject({
  apiName: "OrientTransform",
  displayName: "Orient Transform",
  pluralDisplayName: "Orient Transforms",
  description: "A computed orient correction record produced by the photos_orient WASM module, normalizing image orientation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceOrientation: int(),
    targetOrientation: int(),
    appliedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPermissionGrant = defineObject({
  apiName: "PermissionGrant",
  displayName: "Permission Grant",
  pluralDisplayName: "Permission Grants",
  description: "A record of a metadata permission grant, tracking who was given access to image/metadata capabilities and under what scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantedTo: str(),
    grantedAt: ts(),
    isEgressPermitted: bool(),
    scopePath: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFallbackDateFlag = defineObject({
  apiName: "FallbackDateFlag",
  displayName: "Fallback Date Flag",
  pluralDisplayName: "Fallback Date Flags",
  description: "A flag record marking that a photo's date was derived from filesystem modification time rather than EXIF capture time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flaggedAt: ts(),
    isFlagged: bool(),
    reason: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAlbumContainsPhotoFile = defineLink({
  apiName: "albumContainsPhotoFile",
  one: {
    object: objPhotoAlbum,
    metadata: {
      apiName: "photoFiles",
      displayName: "photoFiles",
      pluralDisplayName: "photoFiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhotoFile,
    metadata: {
      apiName: "album",
      displayName: "album",
      pluralDisplayName: "album",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhotoFileHasMetadata = defineLink({
  apiName: "photoFileHasMetadata",
  one: {
    object: objPhotoFile,
    metadata: {
      apiName: "metadataRecords",
      displayName: "metadataRecords",
      pluralDisplayName: "metadataRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhotoMetadata,
    metadata: {
      apiName: "sourceFile",
      displayName: "sourceFile",
      pluralDisplayName: "sourceFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMetadataHasOrientTransform = defineLink({
  apiName: "metadataHasOrientTransform",
  one: {
    object: objPhotoMetadata,
    metadata: {
      apiName: "orientTransforms",
      displayName: "orientTransforms",
      pluralDisplayName: "orientTransforms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrientTransform,
    metadata: {
      apiName: "sourceMetadata",
      displayName: "sourceMetadata",
      pluralDisplayName: "sourceMetadata",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPermissionGrantCoversAlbum = defineLink({
  apiName: "permissionGrantCoversAlbum",
  one: {
    object: objPermissionGrant,
    metadata: {
      apiName: "coveredAlbums",
      displayName: "coveredAlbums",
      pluralDisplayName: "coveredAlbums",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhotoAlbum,
    metadata: {
      apiName: "grantingRecord",
      displayName: "grantingRecord",
      pluralDisplayName: "grantingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhotoFileHasFallbackFlag = defineLink({
  apiName: "photoFileHasFallbackFlag",
  one: {
    object: objPhotoFile,
    metadata: {
      apiName: "fallbackFlags",
      displayName: "fallbackFlags",
      pluralDisplayName: "fallbackFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFallbackDateFlag,
    metadata: {
      apiName: "flaggedFile",
      displayName: "flaggedFile",
      pluralDisplayName: "flaggedFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "appPhotosToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appPhotosGovernedRecords",
      displayName: "appPhotosGovernedRecords",
      pluralDisplayName: "appPhotosGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhotoAlbum,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "appPhotosToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appPhotosDomainItems",
      displayName: "appPhotosDomainItems",
      pluralDisplayName: "appPhotosDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhotoAlbum,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreatePhotoAlbum = defineCreateObjectAction({
  objectType: objPhotoAlbum,
  apiName: "create-photo-album",
  displayName: "Create Photo Album",
  description: "Creates a new photo album with a given name, initializing it as empty and ready to receive photo files.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    albumName: reqStr(),
    isArchived: reqBool(),
    photoCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractPhotoMetadata = defineCreateObjectAction({
  objectType: objPhotoMetadata,
  apiName: "extract-photo-metadata",
  displayName: "Extract Photo Metadata",
  description: "Runs image/metadata on a photo file to extract EXIF data, creating a metadata record linked to the source file.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    timeSource: reqStr(),
    isFallbackDate: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagFallbackDate = defineCreateObjectAction({
  objectType: objFallbackDateFlag,
  apiName: "flag-fallback-date",
  displayName: "Flag Fallback Date",
  description: "Marks a photo file as having a filesystem-derived date, triggering the File date badge in the UI.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flaggedAt: reqTs(),
    isFlagged: reqBool(),
    reason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantMetadataPermission = defineCreateObjectAction({
  objectType: objPermissionGrant,
  apiName: "grant-metadata-permission",
  displayName: "Grant Metadata Permission",
  description: "Grants image/metadata access to a principal for a scoped filesystem path, recording egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantedTo: reqStr(),
    grantedAt: reqTs(),
    isEgressPermitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyOrientTransform = defineCreateObjectAction({
  objectType: objOrientTransform,
  apiName: "apply-orient-transform",
  displayName: "Apply Orient Transform",
  description: "Executes the photos_orient WASM module to correct image orientation, recording the validation digest and execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceOrientation: reqInt(),
    targetOrientation: reqInt(),
    appliedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
