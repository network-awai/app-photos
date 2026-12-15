export const REPO_FULL_NAME = "network-awai/app-photos" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-photos-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appphotos" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppPhotos" as const;
export const ONTOLOGY_DISPLAY_NAME = "Photos on Mokuroku" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a photo album application that browses filesystem images and reads EXIF metadata, modeling the three-state permission model, fallback date provenance, and orient transformation pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-photos-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PhotoAlbum": "entityId",
  "PhotoFile": "entityId",
  "PhotoMetadata": "entityId",
  "PermissionGrant": "entityId",
  "OrientTransform": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-photo-album": {
    "objectType": "PhotoAlbum",
    "primaryKey": "entityId"
  },
  "grant-metadata-permission": {
    "objectType": "PermissionGrant",
    "primaryKey": "entityId"
  },
  "extract-photo-metadata": {
    "objectType": "PhotoMetadata",
    "primaryKey": "entityId"
  },
  "apply-orient-transform": {
    "objectType": "OrientTransform",
    "primaryKey": "entityId"
  },
  "flag-fallback-date": {
    "objectType": "PhotoMetadata",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
