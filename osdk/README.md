# network-awai/app-shashin — Palantir OSDK & Kotoba OaC

User ontology for Awai Photos, the counterpart of Google Photos. It describes
user data only; repository-management types live in a separate namespace.

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-shashin-v1`
- **Shape**: public Palantir OSDK (`@osdk/maker` object, link and action types; `QueryTypeV2` Functions emitted as `$Queries` by `@osdk/generator`)
- **Canonical interface**: `gov.DomainGovernedArtifact` (imported, not duplicated)

## Object types (user data)

| Object type | Primary key | What it is |
|---|---|---|
| `Photo` | `photoId` | Photo or video; bytes are a `hozon.File`; favorite and trash state |
| `PhotoMetadata` | `metadataId` | EXIF metadata and capture-date source (`exif`, `file-modified`, `fallback`, `user`) |
| `Album` | `albumId` | Named collection with a cover photo |
| `AlbumItem` | `albumItemId` | A photo's place in an album |
| `FaceGroup` (Person) | `faceGroupId` | A recognised person, optionally linked to `renrakusaki.Person` |
| `FaceTag` | `faceTagId` | A person's face in a photo |
| `Share` | `shareId` | Photo or album shared with a contact or by link (consent-gated) |
| `Edit` | `editId` | Non-destructive orient, crop, filter or adjust edit |

## Actions

25 create, modify and delete actions with validation rules in `constants.mts`
and guards in `domain.mts`: import, favorite / unfavorite, trash / restore /
delete forever, metadata extraction and date correction, album create /
rename / cover / delete, add / remove album items, people and face tags,
shares and revocation, apply / revert edits.

Sharing is an external transmission of personal data, so `share-photo` and
`share-album` need a consent receipt with scope `owner` (KOTOBA-164,
`consent.mts`), and an agent can never stand in for the user.

## Functions

`photosByDateRange`, `albumContents`, `photosOfPerson`, `photosOfContact`
(by renrakusaki Person), `favoritePhotos`, `trashedPhotos`.

## Links to other apps

`Photo.hozonFile` -> `hozon.File` (PK `fileId`), `FaceGroup.contact` and
`Share.grantee` -> `renrakusaki.Person` (PK `personId`), by api name only.

## Repository-management ontology

`repo-meta.mts` -> `repo-meta.ontology.json` (namespace `repometa`):
`PermissionGrant` (app capability record). The former `FallbackDateFlag` is now
`PhotoMetadata.dateSource`.

## Commands

```bash
pnpm install --frozen-lockfile
pnpm run generate-sdk
pnpm run check
```

All fixtures are synthetic.
