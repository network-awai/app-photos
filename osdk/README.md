<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-shashin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-shashin-v1`
- **Display Name**: Photos on Mokuroku
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appPhotosToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appPhotosToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PhotoAlbum` (PK: `entityId`) — A user-created album that groups photo files and their extracted metadata into a browsable collection.
- `PhotoFile` (PK: `entityId`) — An individual image file discovered via fs/browse, representing the raw artifact before metadata extraction.
- `PhotoMetadata` (PK: `entityId`) — EXIF-derived metadata record extracted from a photo file, including capture time and orientation.
- `OrientTransform` (PK: `entityId`) — A computed orient correction record produced by the photos_orient WASM module, normalizing image orientation.
- `PermissionGrant` (PK: `entityId`) — A record of a metadata permission grant, tracking who was given access to image/metadata capabilities and under what scope.
- `FallbackDateFlag` (PK: `entityId`) — A flag record marking that a photo's date was derived from filesystem modification time rather than EXIF capture time.
