// User ontology for network-awai/app-shashin (the Google Photos counterpart).
// Describes user data only: photos and their metadata, albums, people (face
// groups), shares, edits, favorites and trash. Repository-management types
// live in repo-meta.mts.
import { defineObject } from "@osdk/maker";
import {
  extCanonicalParent,
  extRepositoryAnchor,
  governedProperties,
  importAppObject,
  interfaceMapping,
} from "./governance.mts";
import {
  bool,
  createAction,
  deleteAction,
  fkLink,
  int,
  long,
  modifyAction,
  optChoice,
  optStr,
  optTs,
  reqBool,
  reqChoice,
  reqInt,
  reqLong,
  reqStr,
  reqTs,
  str,
  ts,
  type ObjectType,
} from "./maker-helpers.mts";
import { ACTORS, CONSENT_SCOPES } from "./consent.mts";
import { DATE_SOURCES, EDIT_KINDS, MEDIA_KINDS, SHARE_GRANTEE_KINDS } from "./enums.mts";

const consentParams = { consentReceiptId: optStr(), consentScope: optChoice(CONSENT_SCOPES), actor: optChoice(ACTORS) };

// Cross-app references (by api name; the owning app keeps the full type).
export const extHozonFile = importAppObject({
  apiName: "hozon.File",
  displayName: "Hozon File",
  pluralDisplayName: "Hozon Files",
  primaryKey: "fileId",
});
export const extRenrakusakiPerson = importAppObject({
  apiName: "renrakusaki.Person",
  displayName: "Renrakusaki Person",
  pluralDisplayName: "Renrakusaki People",
  primaryKey: "personId",
});

export const objPhoto = defineObject({
  apiName: "Photo",
  displayName: "Photo",
  pluralDisplayName: "Photos",
  description: "A photo or video in the library. Its bytes are an Awai Drive (hozon) File; favorite and trash state live here.",
  primaryKeyPropertyApiName: "photoId",
  titlePropertyApiName: "fileName",
  implementsInterfaces: interfaceMapping,
  properties: {
    photoId: str(),
    fileName: str(),
    mimeType: str(),
    mediaKind: str(),
    widthPx: int(),
    heightPx: int(),
    sizeBytes: long(),
    contentSha256: str(),
    capturedAt: ts(),
    hozonFileId: str(),
    isFavorite: bool(),
    favoritedAt: ts(),
    lifecycleState: str(),
    trashedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhotoMetadata = defineObject({
  apiName: "PhotoMetadata",
  displayName: "Photo Metadata",
  pluralDisplayName: "Photo Metadata",
  description: "EXIF-derived metadata of one photo, with where its capture date came from (EXIF, file time, fallback or the user).",
  primaryKeyPropertyApiName: "metadataId",
  titlePropertyApiName: "metadataId",
  implementsInterfaces: interfaceMapping,
  properties: {
    metadataId: str(),
    photoId: str(),
    cameraMake: str(),
    cameraModel: str(),
    capturedAt: ts(),
    dateSource: str(),
    hasLocation: bool(),
    exifOrientation: int(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAlbum = defineObject({
  apiName: "Album",
  displayName: "Album",
  pluralDisplayName: "Albums",
  description: "A named, ordered collection of photos chosen by the user.",
  primaryKeyPropertyApiName: "albumId",
  titlePropertyApiName: "title",
  implementsInterfaces: interfaceMapping,
  properties: {
    albumId: str(),
    title: str(),
    coverPhotoId: str(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAlbumItem = defineObject({
  apiName: "AlbumItem",
  displayName: "Album Item",
  pluralDisplayName: "Album Items",
  description: "One photo's place in one album.",
  primaryKeyPropertyApiName: "albumItemId",
  titlePropertyApiName: "albumItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    albumItemId: str(),
    albumId: str(),
    photoId: str(),
    position: int(),
    addedAt: ts(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFaceGroup = defineObject({
  apiName: "FaceGroup",
  displayName: "Person",
  pluralDisplayName: "People",
  description: "A group of faces the library recognises as one person, optionally linked to a renrakusaki contact.",
  primaryKeyPropertyApiName: "faceGroupId",
  titlePropertyApiName: "label",
  implementsInterfaces: interfaceMapping,
  properties: {
    faceGroupId: str(),
    label: str(),
    renrakusakiPersonId: str(),
    isHidden: bool(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFaceTag = defineObject({
  apiName: "FaceTag",
  displayName: "Face Tag",
  pluralDisplayName: "Face Tags",
  description: "One face of a person (face group) found in one photo.",
  primaryKeyPropertyApiName: "faceTagId",
  titlePropertyApiName: "faceTagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    faceTagId: str(),
    faceGroupId: str(),
    photoId: str(),
    confirmed: bool(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShare = defineObject({
  apiName: "Share",
  displayName: "Share",
  pluralDisplayName: "Shares",
  description: "A photo or album shared with a renrakusaki contact or by link. Creating one is an external transmission gated by the KOTOBA-164 consent rule.",
  primaryKeyPropertyApiName: "shareId",
  titlePropertyApiName: "shareId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shareId: str(),
    photoId: str(),
    albumId: str(),
    granteeKind: str(),
    granteePersonId: str(),
    shareState: str(),
    sharedAt: ts(),
    revokedAt: ts(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdit = defineObject({
  apiName: "Edit",
  displayName: "Edit",
  pluralDisplayName: "Edits",
  description: "A non-destructive edit of a photo (orient, crop, filter or adjust) that can be reverted.",
  primaryKeyPropertyApiName: "editId",
  titlePropertyApiName: "editId",
  implementsInterfaces: interfaceMapping,
  properties: {
    editId: str(),
    photoId: str(),
    editKind: str(),
    rotationDegrees: int(),
    filterName: str(),
    editState: str(),
    appliedAt: ts(),
    revertedAt: ts(),
    ...governedProperties(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

// ---- Links ---------------------------------------------------------------

export const linkPhotoStorage = fkLink({
  apiName: "photoStoredInHozonFile",
  one: extHozonFile,
  oneSideName: "shashinPhotos",
  many: objPhoto,
  manySideName: "hozonFile",
  foreignKey: "hozonFileId",
});
export const linkMetadataPhoto = fkLink({
  apiName: "metadataOfPhoto",
  one: objPhoto,
  oneSideName: "metadata",
  many: objPhotoMetadata,
  manySideName: "photo",
  foreignKey: "photoId",
});
export const linkAlbumItemAlbum = fkLink({
  apiName: "albumItemInAlbum",
  one: objAlbum,
  oneSideName: "items",
  many: objAlbumItem,
  manySideName: "album",
  foreignKey: "albumId",
});
export const linkAlbumItemPhoto = fkLink({
  apiName: "albumItemShowsPhoto",
  one: objPhoto,
  oneSideName: "albumItems",
  many: objAlbumItem,
  manySideName: "photo",
  foreignKey: "photoId",
});
export const linkAlbumCover = fkLink({
  apiName: "albumCoverPhoto",
  one: objPhoto,
  oneSideName: "coverOfAlbums",
  many: objAlbum,
  manySideName: "coverPhoto",
  foreignKey: "coverPhotoId",
});
export const linkFaceGroupPerson = fkLink({
  apiName: "faceGroupIsPerson",
  one: extRenrakusakiPerson,
  oneSideName: "shashinFaceGroups",
  many: objFaceGroup,
  manySideName: "contact",
  foreignKey: "renrakusakiPersonId",
});
export const linkFaceTagGroup = fkLink({
  apiName: "faceTagOfGroup",
  one: objFaceGroup,
  oneSideName: "faceTags",
  many: objFaceTag,
  manySideName: "faceGroup",
  foreignKey: "faceGroupId",
});
export const linkFaceTagPhoto = fkLink({
  apiName: "faceTagInPhoto",
  one: objPhoto,
  oneSideName: "faceTags",
  many: objFaceTag,
  manySideName: "photo",
  foreignKey: "photoId",
});
export const linkSharePhoto = fkLink({
  apiName: "shareOfPhoto",
  one: objPhoto,
  oneSideName: "shares",
  many: objShare,
  manySideName: "photo",
  foreignKey: "photoId",
});
export const linkShareAlbum = fkLink({
  apiName: "shareOfAlbum",
  one: objAlbum,
  oneSideName: "shares",
  many: objShare,
  manySideName: "album",
  foreignKey: "albumId",
});
export const linkShareGrantee = fkLink({
  apiName: "shareWithPerson",
  one: extRenrakusakiPerson,
  oneSideName: "shashinSharesReceived",
  many: objShare,
  manySideName: "grantee",
  foreignKey: "granteePersonId",
});
export const linkEditPhoto = fkLink({
  apiName: "editOfPhoto",
  one: objPhoto,
  oneSideName: "edits",
  many: objEdit,
  manySideName: "photo",
  foreignKey: "photoId",
});
export const linkToRepositoryAnchor = fkLink({
  apiName: "appPhotosToRepositoryAnchor",
  one: extRepositoryAnchor as unknown as ObjectType,
  oneSideName: "appPhotosGovernedRecords",
  many: objPhoto,
  manySideName: "repositoryAnchor",
  foreignKey: "repositoryAnchorId",
});
export const linkToCanonicalParent = fkLink({
  apiName: "appPhotosToCanonicalParent",
  one: extCanonicalParent as unknown as ObjectType,
  oneSideName: "appPhotosDomainItems",
  many: objPhoto,
  manySideName: "canonicalDomain",
  foreignKey: "canonicalTargetId",
});

// ---- Actions ---------------------------------------------------------------

export const actionImportPhoto = createAction(objPhoto, {
  apiName: "import-photo",
  displayName: "Import Photo",
  description: "Adds a photo or video whose bytes are already an Awai Drive (hozon) File.",
  parameters: {
    photoId: reqStr(),
    fileName: reqStr(),
    mimeType: reqStr(),
    mediaKind: reqChoice(MEDIA_KINDS),
    widthPx: reqInt(),
    heightPx: reqInt(),
    sizeBytes: reqLong(),
    contentSha256: reqStr(),
    capturedAt: reqTs(),
    hozonFileId: reqStr(),
  },
});
export const actionFavoritePhoto = modifyAction(objPhoto, {
  apiName: "favorite-photo",
  displayName: "Add to Favorites",
  description: "Marks an active photo as a favorite.",
  parameters: { isFavorite: reqBool(), favoritedAt: optTs() },
});
export const actionUnfavoritePhoto = modifyAction(objPhoto, {
  apiName: "unfavorite-photo",
  displayName: "Remove from Favorites",
  description: "Removes a photo from favorites.",
  parameters: { isFavorite: reqBool() },
});
export const actionTrashPhoto = modifyAction(objPhoto, {
  apiName: "trash-photo",
  displayName: "Move Photo to Trash",
  description: "Moves an active photo to the trash.",
  parameters: { lifecycleState: reqChoice(["trashed"]), trashedAt: optTs() },
});
export const actionRestorePhoto = modifyAction(objPhoto, {
  apiName: "restore-photo",
  displayName: "Restore Photo",
  description: "Restores a trashed photo.",
  parameters: { lifecycleState: reqChoice(["active"]) },
});
export const actionDeletePhoto = deleteAction(objPhoto, {
  apiName: "delete-photo",
  displayName: "Delete Photo Forever",
  description: "Permanently deletes a photo that is already in the trash and no longer in any album, share or face tag.",
});
export const actionExtractPhotoMetadata = createAction(objPhotoMetadata, {
  apiName: "extract-photo-metadata",
  displayName: "Extract Photo Metadata",
  description: "Records the metadata read from a photo and where its capture date came from.",
  parameters: {
    metadataId: reqStr(),
    photoId: reqStr(),
    cameraMake: optStr(),
    cameraModel: optStr(),
    capturedAt: reqTs(),
    dateSource: reqChoice(DATE_SOURCES),
    hasLocation: reqBool(),
    exifOrientation: reqInt(),
  },
});
export const actionFlagFallbackDate = modifyAction(objPhotoMetadata, {
  apiName: "flag-fallback-date",
  displayName: "Flag Fallback Date",
  description: "Marks a capture date as a fallback because the EXIF date was missing or invalid.",
  parameters: { dateSource: reqChoice(["fallback"]), capturedAt: reqTs() },
});
export const actionCorrectCaptureDate = modifyAction(objPhotoMetadata, {
  apiName: "correct-capture-date",
  displayName: "Edit Date and Time",
  description: "The user sets the capture date of a photo; the date source becomes user.",
  parameters: { dateSource: reqChoice(["user"]), capturedAt: reqTs() },
});
export const actionCreateAlbum = createAction(objAlbum, {
  apiName: "create-album",
  displayName: "Create Album",
  description: "Creates an empty album.",
  parameters: { albumId: reqStr(), title: reqStr() },
});
export const actionRenameAlbum = modifyAction(objAlbum, {
  apiName: "rename-album",
  displayName: "Rename Album",
  description: "Changes an album's title.",
  parameters: { title: reqStr() },
});
export const actionSetAlbumCover = modifyAction(objAlbum, {
  apiName: "set-album-cover",
  displayName: "Set Album Cover",
  description: "Uses a photo that is in the album as its cover.",
  parameters: { coverPhotoId: reqStr() },
});
export const actionDeleteAlbum = deleteAction(objAlbum, {
  apiName: "delete-album",
  displayName: "Delete Album",
  description: "Deletes an album that has no items and no active shares. Photos are not deleted.",
});
export const actionAddPhotoToAlbum = createAction(objAlbumItem, {
  apiName: "add-photo-to-album",
  displayName: "Add Photo to Album",
  description: "Adds an active photo to an album at a position; a photo appears at most once per album.",
  parameters: { albumItemId: reqStr(), albumId: reqStr(), photoId: reqStr(), position: reqInt(), addedAt: reqTs() },
});
export const actionRemovePhotoFromAlbum = deleteAction(objAlbumItem, {
  apiName: "remove-photo-from-album",
  displayName: "Remove Photo from Album",
  description: "Takes a photo out of an album without deleting it.",
});
export const actionCreateFaceGroup = createAction(objFaceGroup, {
  apiName: "create-face-group",
  displayName: "Create Person",
  description: "Creates a face group for a person recognised in the library.",
  parameters: { faceGroupId: reqStr(), label: reqStr() },
});
export const actionLinkFaceGroupToPerson = modifyAction(objFaceGroup, {
  apiName: "link-face-group-to-person",
  displayName: "Link Person to Contact",
  description: "Links a face group to a renrakusaki Person.",
  parameters: { renrakusakiPersonId: reqStr() },
});
export const actionHideFaceGroup = modifyAction(objFaceGroup, {
  apiName: "hide-face-group",
  displayName: "Hide or Show Person",
  description: "Hides a person from the People view, or shows them again.",
  parameters: { isHidden: reqBool() },
});
export const actionTagFace = createAction(objFaceTag, {
  apiName: "tag-face",
  displayName: "Tag Face",
  description: "Records that a person's face appears in an active photo.",
  parameters: { faceTagId: reqStr(), faceGroupId: reqStr(), photoId: reqStr(), confirmed: reqBool() },
});
export const actionUntagFace = deleteAction(objFaceTag, {
  apiName: "untag-face",
  displayName: "Remove Face Tag",
  description: "Removes a face tag that was wrong.",
});
export const actionSharePhoto = createAction(objShare, {
  apiName: "share-photo",
  displayName: "Share Photo",
  description: "Shares an active photo with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).",
  parameters: { shareId: reqStr(), photoId: reqStr(), granteeKind: reqChoice(SHARE_GRANTEE_KINDS), granteePersonId: optStr(), sharedAt: reqTs(), ...consentParams },
});
export const actionShareAlbum = createAction(objShare, {
  apiName: "share-album",
  displayName: "Share Album",
  description: "Shares an album with a renrakusaki contact or by link. Requires a consent receipt (KOTOBA-164).",
  parameters: { shareId: reqStr(), albumId: reqStr(), granteeKind: reqChoice(SHARE_GRANTEE_KINDS), granteePersonId: optStr(), sharedAt: reqTs(), ...consentParams },
});
export const actionRevokeShare = modifyAction(objShare, {
  apiName: "revoke-share",
  displayName: "Stop Sharing",
  description: "Revokes an active share.",
  parameters: { shareState: reqChoice(["revoked"]), revokedAt: optTs() },
});
export const actionApplyEdit = createAction(objEdit, {
  apiName: "apply-edit",
  displayName: "Apply Edit",
  description: "Applies a non-destructive edit to an active photo. An orient edit rotates by 90, 180 or 270 degrees.",
  parameters: {
    editId: reqStr(),
    photoId: reqStr(),
    editKind: reqChoice(EDIT_KINDS),
    rotationDegrees: reqInt(),
    filterName: optStr(),
    appliedAt: reqTs(),
  },
});
export const actionRevertEdit = modifyAction(objEdit, {
  apiName: "revert-edit",
  displayName: "Revert Edit",
  description: "Reverts an applied edit.",
  parameters: { editState: reqChoice(["reverted"]), revertedAt: optTs() },
});
