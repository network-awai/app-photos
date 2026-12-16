// Synthetic fixture data (no real people, places or photos) for tests and `cli.mts validate`.
import type { ActionApiName } from "./constants.mts";
import type { DomainOsdkRuntime } from "./runtime.mts";

export const FIXED_NOW = "2026-12-16T09:00:00.000Z";

const photo = (photoId: string, capturedAt: string, sha: string, extra: Record<string, unknown> = {}) => ({
  photoId,
  fileName: `${photoId}.jpg`,
  mimeType: "image/jpeg",
  mediaKind: "photo",
  widthPx: 4000,
  heightPx: 3000,
  sizeBytes: 2_500_000,
  contentSha256: sha.repeat(64),
  capturedAt,
  hozonFileId: `file-${photoId}`,
  ...extra,
});

export const FIXTURE_STEPS: ReadonlyArray<readonly [ActionApiName, Record<string, unknown>]> = [
  ["import-photo", photo("pho-beach", "2026-07-01T10:00:00.000Z", "a")],
  ["import-photo", photo("pho-mountain", "2026-08-15T07:30:00.000Z", "b")],
  ["import-photo", photo("pho-party", "2026-11-20T19:00:00.000Z", "c")],
  ["import-photo", { ...photo("pho-clip", "2026-12-01T12:00:00.000Z", "d"), fileName: "pho-clip.mp4", mimeType: "video/mp4", mediaKind: "video" }],
  ["extract-photo-metadata", { metadataId: "meta-beach", photoId: "pho-beach", cameraMake: "Example", cameraModel: "Cam 1", capturedAt: "2026-07-01T10:00:00.000Z", dateSource: "exif", hasLocation: false, exifOrientation: 1 }],
  ["extract-photo-metadata", { metadataId: "meta-party", photoId: "pho-party", capturedAt: "2026-11-20T19:00:00.000Z", dateSource: "file-modified", hasLocation: false, exifOrientation: 6 }],
  ["create-album", { albumId: "alb-summer", title: "Summer" }],
  ["add-photo-to-album", { albumItemId: "item-summer-2", albumId: "alb-summer", photoId: "pho-mountain", position: 2, addedAt: "2026-12-02T00:00:00.000Z" }],
  ["add-photo-to-album", { albumItemId: "item-summer-1", albumId: "alb-summer", photoId: "pho-beach", position: 1, addedAt: "2026-12-02T00:00:00.000Z" }],
  ["create-face-group", { faceGroupId: "face-a", label: "Person A" }],
  ["create-face-group", { faceGroupId: "face-b", label: "Person B" }],
  ["link-face-group-to-person", { faceGroupId: "face-a", renrakusakiPersonId: "person-synthetic-a" }],
  ["tag-face", { faceTagId: "tag-a-beach", faceGroupId: "face-a", photoId: "pho-beach", confirmed: true }],
  ["tag-face", { faceTagId: "tag-a-party", faceGroupId: "face-a", photoId: "pho-party", confirmed: true }],
  ["tag-face", { faceTagId: "tag-b-party", faceGroupId: "face-b", photoId: "pho-party", confirmed: false }],
  ["favorite-photo", { photoId: "pho-mountain", isFavorite: true, favoritedAt: "2026-12-05T00:00:00.000Z" }],
  ["favorite-photo", { photoId: "pho-party", isFavorite: true, favoritedAt: "2026-12-06T00:00:00.000Z" }],
  ["apply-edit", { editId: "edit-party-orient", photoId: "pho-party", editKind: "orient", rotationDegrees: 90, appliedAt: "2026-12-07T00:00:00.000Z" }],
];

/** Runs every fixture step through VALIDATE_ONLY -> VALIDATE_AND_EXECUTE; throws on the first failure. */
export function seedFixture(runtime: DomainOsdkRuntime): DomainOsdkRuntime {
  for (const [action, params] of FIXTURE_STEPS) {
    const result = runtime.submit(action, params);
    if (!result.ok) throw new Error(`Fixture step ${action} failed: ${result.reason}`);
  }
  return runtime;
}
