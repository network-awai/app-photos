import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-photos under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPhotoAlbum = defineObject({
  apiName: "PhotoAlbum",
  displayName: "Photo Album",
  pluralDisplayName: "Photo Albums",
  description: "A top-level album grouping photos browsed from a filesystem directory via fs/browse.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    albumName: str(),
    sourcePath: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhotoFile = defineObject({
  apiName: "PhotoFile",
  displayName: "Photo File",
  pluralDisplayName: "Photo Files",
  description: "An individual image file discovered by fs/browse, representing the raw file on disk before metadata extraction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fileName: str(),
    fileSizeBytes: int(),
    fileModifiedAt: ts(),
    fileExtension: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhotoMetadata = defineObject({
  apiName: "PhotoMetadata",
  displayName: "Photo Metadata",
  pluralDisplayName: "Photo Metadatas",
  description: "EXIF metadata extracted from a photo file via image/metadata, including capture time, camera info, and orientation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capturedAt: ts(),
    timeSource: str(),
    cameraMake: str(),
    cameraModel: str(),
    isoSpeed: int(),
    focalLengthMm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPermissionGrant = defineObject({
  apiName: "PermissionGrant",
  displayName: "Permission Grant",
  pluralDisplayName: "Permission Grants",
  description: "A record of a capability grant (fs/browse or image/metadata) for a given album, modeling the three-state permission model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    grantStatus: str(),
    grantedAt: ts(),
    revokedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrientTransform = defineObject({
  apiName: "OrientTransform",
  displayName: "Orient Transform",
  pluralDisplayName: "Orient Transforms",
  description: "A record of an orientation correction applied to a photo via the photos_orient WASM module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originalOrientation: int(),
    targetOrientation: int(),
    transformedAt: ts(),
    transformSucceeded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAlbumContainsPhoto = defineLink({
  apiName: "albumContainsPhoto",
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
      apiName: "parentAlbum",
      displayName: "parentAlbum",
      pluralDisplayName: "parentAlbum",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhotoHasMetadata = defineLink({
  apiName: "photoHasMetadata",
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
      apiName: "sourcePhoto",
      displayName: "sourcePhoto",
      pluralDisplayName: "sourcePhoto",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAlbumHasPermission = defineLink({
  apiName: "albumHasPermission",
  one: {
    object: objPhotoAlbum,
    metadata: {
      apiName: "permissionGrants",
      displayName: "permissionGrants",
      pluralDisplayName: "permissionGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPermissionGrant,
    metadata: {
      apiName: "parentAlbum",
      displayName: "parentAlbum",
      pluralDisplayName: "parentAlbum",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhotoHasOrientTransform = defineLink({
  apiName: "photoHasOrientTransform",
  one: {
    object: objPhotoFile,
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
      apiName: "sourcePhoto",
      displayName: "sourcePhoto",
      pluralDisplayName: "sourcePhoto",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreatePhotoAlbum = defineCreateObjectAction({
  objectType: objPhotoAlbum,
  apiName: "create-photo-album",
  displayName: "Create Photo Album",
  description: "Creates a new photo album from a browsed filesystem directory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    albumName: reqStr(),
    sourcePath: reqStr(),
    isActive: reqBool(),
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
  description: "Grants or revokes image/metadata capability for an album, including the metadata-only-denied state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    grantStatus: reqStr(),
    grantedAt: reqTs(),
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
  description: "Reads EXIF metadata from a photo file, recording the time source used (exif vs file-modified fallback).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    timeSource: reqStr(),
    cameraMake: reqStr(),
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
  description: "Applies an orientation correction to a photo using the photos_orient WASM module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originalOrientation: reqInt(),
    targetOrientation: reqInt(),
    transformedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagFallbackDate = defineCreateObjectAction({
  objectType: objPhotoMetadata,
  apiName: "flag-fallback-date",
  displayName: "Flag Fallback Date",
  description: "Marks a metadata record as using a filesystem fallback date, triggering the File date badge.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    timeSource: reqStr(),
    cameraMake: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
