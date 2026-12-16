// One accepted and one rejected case per action type, on synthetic fixtures.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ACTION_BINDINGS, REPO_FULL_NAME, type ActionApiName } from "./constants.mts";
import { FIXED_NOW, seedFixture } from "./fixtures.mts";
import { createDomainOsdkRuntime, type DomainOsdkRuntime } from "./runtime.mts";

type Params = Record<string, unknown>;
interface ActionCase {
  readonly setup?: (rt: DomainOsdkRuntime) => void;
  readonly ok: Params;
  readonly check: (rt: DomainOsdkRuntime) => void;
  readonly reject: Params;
  readonly rejectMatch: RegExp;
}

const fresh = () => seedFixture(createDomainOsdkRuntime({ now: () => FIXED_NOW }));
const must = (rt: DomainOsdkRuntime, action: ActionApiName, params: Params) => {
  const r = rt.submit(action, params);
  assert.equal(r.ok, true, r.reason);
};
const obj = (rt: DomainOsdkRuntime, type: string, pk: string) => rt.getObject(type, pk);

const CONSENT = { consentReceiptId: "consent-synthetic-001", consentScope: "owner", actor: "user" } as const;

const ACTION_CASES: Record<ActionApiName, ActionCase> = {
  "import-photo": {
    ok: { photoId: "pho-new", fileName: "pho-new.jpg", mimeType: "image/jpeg", mediaKind: "photo", widthPx: 10, heightPx: 10, sizeBytes: 100, contentSha256: "e".repeat(64), capturedAt: FIXED_NOW, hozonFileId: "file-pho-new" },
    check: (rt) => {
      assert.equal(obj(rt, "Photo", "pho-new")?.lifecycleState, "active");
      assert.equal(obj(rt, "Photo", "pho-new")?.isFavorite, false);
    },
    reject: { photoId: "pho-bad", fileName: "x.jpg", mimeType: "image/jpeg", mediaKind: "photo", widthPx: 10, heightPx: 10, sizeBytes: 100, contentSha256: "e".repeat(64), capturedAt: FIXED_NOW },
    rejectMatch: /hozonFileId/,
  },
  "favorite-photo": {
    ok: { photoId: "pho-beach", isFavorite: true },
    check: (rt) => assert.equal(obj(rt, "Photo", "pho-beach")?.favoritedAt, FIXED_NOW),
    reject: { photoId: "pho-mountain", isFavorite: true },
    rejectMatch: /isFavorite is true/,
  },
  "unfavorite-photo": {
    ok: { photoId: "pho-mountain", isFavorite: false },
    check: (rt) => {
      assert.equal(obj(rt, "Photo", "pho-mountain")?.isFavorite, false);
      assert.equal(obj(rt, "Photo", "pho-mountain")?.favoritedAt, undefined);
    },
    reject: { photoId: "pho-beach", isFavorite: false },
    rejectMatch: /isFavorite is false/,
  },
  "trash-photo": {
    ok: { photoId: "pho-clip", lifecycleState: "trashed" },
    check: (rt) => assert.equal(obj(rt, "Photo", "pho-clip")?.trashedAt, FIXED_NOW),
    reject: { photoId: "pho-clip", lifecycleState: "deleted" },
    rejectMatch: /lifecycleState/,
  },
  "restore-photo": {
    setup: (rt) => must(rt, "trash-photo", { photoId: "pho-clip", lifecycleState: "trashed" }),
    ok: { photoId: "pho-clip", lifecycleState: "active" },
    check: (rt) => assert.equal(obj(rt, "Photo", "pho-clip")?.trashedAt, undefined),
    reject: { photoId: "pho-beach", lifecycleState: "active" },
    rejectMatch: /lifecycleState is active/,
  },
  "delete-photo": {
    setup: (rt) => {
      must(rt, "trash-photo", { photoId: "pho-clip", lifecycleState: "trashed" });
      must(rt, "trash-photo", { photoId: "pho-beach", lifecycleState: "trashed" });
    },
    ok: { photoId: "pho-clip" },
    check: (rt) => assert.equal(obj(rt, "Photo", "pho-clip"), undefined),
    reject: { photoId: "pho-beach" },
    rejectMatch: /albums first/,
  },
  "extract-photo-metadata": {
    ok: { metadataId: "meta-clip", photoId: "pho-clip", capturedAt: FIXED_NOW, dateSource: "exif", hasLocation: false, exifOrientation: 1 },
    check: (rt) => assert.equal(obj(rt, "PhotoMetadata", "meta-clip")?.photoId, "pho-clip"),
    reject: { metadataId: "meta-x", photoId: "pho-missing", capturedAt: FIXED_NOW, dateSource: "exif", hasLocation: false, exifOrientation: 1 },
    rejectMatch: /missing Photo/,
  },
  "flag-fallback-date": {
    ok: { metadataId: "meta-party", dateSource: "fallback", capturedAt: "2026-11-20T00:00:00.000Z" },
    check: (rt) => assert.equal(obj(rt, "PhotoMetadata", "meta-party")?.dateSource, "fallback"),
    reject: { metadataId: "meta-party", dateSource: "exif", capturedAt: FIXED_NOW },
    rejectMatch: /dateSource/,
  },
  "correct-capture-date": {
    ok: { metadataId: "meta-beach", dateSource: "user", capturedAt: "2026-07-02T10:00:00.000Z" },
    check: (rt) => assert.equal(obj(rt, "PhotoMetadata", "meta-beach")?.capturedAt, "2026-07-02T10:00:00.000Z"),
    reject: { metadataId: "meta-missing", dateSource: "user", capturedAt: FIXED_NOW },
    rejectMatch: /No PhotoMetadata/,
  },
  "create-album": {
    ok: { albumId: "alb-new", title: "Trip" },
    check: (rt) => assert.equal(obj(rt, "Album", "alb-new")?.title, "Trip"),
    reject: { albumId: "alb-summer", title: "Again" },
    rejectMatch: /Duplicate/,
  },
  "rename-album": {
    ok: { albumId: "alb-summer", title: "Summer 2026" },
    check: (rt) => assert.equal(obj(rt, "Album", "alb-summer")?.title, "Summer 2026"),
    reject: { albumId: "alb-summer", title: " " },
    rejectMatch: /Missing required parameter "title"/,
  },
  "set-album-cover": {
    ok: { albumId: "alb-summer", coverPhotoId: "pho-beach" },
    check: (rt) => assert.equal(obj(rt, "Album", "alb-summer")?.coverPhotoId, "pho-beach"),
    reject: { albumId: "alb-summer", coverPhotoId: "pho-party" },
    rejectMatch: /must be in the album/,
  },
  "delete-album": {
    setup: (rt) => must(rt, "create-album", { albumId: "alb-empty", title: "Empty" }),
    ok: { albumId: "alb-empty" },
    check: (rt) => assert.equal(obj(rt, "Album", "alb-empty"), undefined),
    reject: { albumId: "alb-summer" },
    rejectMatch: /still has photos/,
  },
  "add-photo-to-album": {
    ok: { albumItemId: "item-summer-3", albumId: "alb-summer", photoId: "pho-party", position: 3, addedAt: FIXED_NOW },
    check: (rt) => assert.equal(obj(rt, "AlbumItem", "item-summer-3")?.photoId, "pho-party"),
    reject: { albumItemId: "item-summer-dup", albumId: "alb-summer", photoId: "pho-beach", position: 4, addedAt: FIXED_NOW },
    rejectMatch: /already in the album/,
  },
  "remove-photo-from-album": {
    ok: { albumItemId: "item-summer-1" },
    check: (rt) => assert.equal(obj(rt, "AlbumItem", "item-summer-1"), undefined),
    reject: { albumItemId: "item-missing" },
    rejectMatch: /No AlbumItem/,
  },
  "create-face-group": {
    ok: { faceGroupId: "face-c", label: "Person C" },
    check: (rt) => assert.equal(obj(rt, "FaceGroup", "face-c")?.isHidden, false),
    reject: { faceGroupId: "face-d" },
    rejectMatch: /label/,
  },
  "link-face-group-to-person": {
    ok: { faceGroupId: "face-b", renrakusakiPersonId: "person-synthetic-b" },
    check: (rt) => assert.equal(obj(rt, "FaceGroup", "face-b")?.renrakusakiPersonId, "person-synthetic-b"),
    reject: { faceGroupId: "face-b", renrakusakiPersonId: "person-synthetic-a" },
    rejectMatch: /already linked/,
  },
  "hide-face-group": {
    ok: { faceGroupId: "face-b", isHidden: true },
    check: (rt) => assert.equal(obj(rt, "FaceGroup", "face-b")?.isHidden, true),
    reject: { faceGroupId: "face-missing", isHidden: true },
    rejectMatch: /No FaceGroup/,
  },
  "tag-face": {
    ok: { faceTagId: "tag-b-beach", faceGroupId: "face-b", photoId: "pho-beach", confirmed: true },
    check: (rt) => assert.equal(obj(rt, "FaceTag", "tag-b-beach")?.faceGroupId, "face-b"),
    reject: { faceTagId: "tag-a-beach-2", faceGroupId: "face-a", photoId: "pho-beach", confirmed: true },
    rejectMatch: /already tagged/,
  },
  "untag-face": {
    ok: { faceTagId: "tag-b-party" },
    check: (rt) => assert.equal(obj(rt, "FaceTag", "tag-b-party"), undefined),
    reject: { faceTagId: "tag-missing" },
    rejectMatch: /No FaceTag/,
  },
  "share-photo": {
    ok: { shareId: "share-beach", photoId: "pho-beach", granteeKind: "person", granteePersonId: "person-synthetic-a", sharedAt: FIXED_NOW, ...CONSENT },
    check: (rt) => {
      const share = obj(rt, "Share", "share-beach");
      assert.equal(share?.shareState, "active");
      assert.equal(share?.egressPermitted, false);
      assert.equal(share?.consentReceiptId, undefined, "consent fields stay on the receipt, not the record");
      assert.equal(rt.getReceipts().at(-1)?.consentScope, "owner");
    },
    reject: { shareId: "share-x", photoId: "pho-beach", granteeKind: "person", granteePersonId: "person-synthetic-a", sharedAt: FIXED_NOW },
    rejectMatch: /Consent required/,
  },
  "share-album": {
    ok: { shareId: "share-summer", albumId: "alb-summer", granteeKind: "link", sharedAt: FIXED_NOW, ...CONSENT },
    check: (rt) => assert.equal(obj(rt, "Share", "share-summer")?.albumId, "alb-summer"),
    reject: { shareId: "share-y", albumId: "alb-summer", granteeKind: "link", sharedAt: FIXED_NOW, ...CONSENT, actor: "agent" },
    rejectMatch: /agent cannot substitute/,
  },
  "revoke-share": {
    setup: (rt) => must(rt, "share-album", { shareId: "share-summer", albumId: "alb-summer", granteeKind: "link", sharedAt: FIXED_NOW, ...CONSENT }),
    ok: { shareId: "share-summer", shareState: "revoked" },
    check: (rt) => assert.equal(obj(rt, "Share", "share-summer")?.revokedAt, FIXED_NOW),
    reject: { shareId: "share-missing", shareState: "revoked" },
    rejectMatch: /No Share/,
  },
  "apply-edit": {
    ok: { editId: "edit-beach-filter", photoId: "pho-beach", editKind: "filter", rotationDegrees: 0, filterName: "warm", appliedAt: FIXED_NOW },
    check: (rt) => assert.equal(obj(rt, "Edit", "edit-beach-filter")?.editState, "applied"),
    reject: { editId: "edit-bad", photoId: "pho-beach", editKind: "orient", rotationDegrees: 45, appliedAt: FIXED_NOW },
    rejectMatch: /90, 180 or 270/,
  },
  "revert-edit": {
    ok: { editId: "edit-party-orient", editState: "reverted" },
    check: (rt) => assert.equal(obj(rt, "Edit", "edit-party-orient")?.revertedAt, FIXED_NOW),
    reject: { editId: "edit-party-orient", editState: "applied" },
    rejectMatch: /editState/,
  },
};

describe(`${REPO_FULL_NAME} action types`, () => {
  it("has a test case for every action type", () => {
    assert.deepEqual(Object.keys(ACTION_CASES).sort(), Object.keys(ACTION_BINDINGS).sort());
  });

  for (const [action, c] of Object.entries(ACTION_CASES) as Array<[ActionApiName, ActionCase]>) {
    it(`${action}: validates, executes and rejects invalid input`, () => {
      const rt = fresh();
      c.setup?.(rt);
      const before = rt.getReceipts().length;
      const result = rt.submit(action, c.ok);
      assert.equal(result.ok, true, result.reason);
      assert.equal(result.receipt?.executionMode, "VALIDATE_AND_EXECUTE");
      assert.equal(result.receipt?.egressPermitted, false);
      assert.equal(rt.getReceipts().length, before + 1);
      c.check(rt);

      const rejected = fresh();
      c.setup?.(rejected);
      const bad = rejected.submit(action, c.reject);
      assert.equal(bad.ok, false);
      assert.match(bad.reason ?? "", c.rejectMatch);
    });
  }

  it("VALIDATE_ONLY never writes", () => {
    const rt = fresh();
    const dry = rt.executeAction("trash-photo", "VALIDATE_ONLY", { photoId: "pho-clip", lifecycleState: "trashed", egressPermitted: false });
    assert.equal(dry.ok, true);
    assert.equal(rt.getObject("Photo", "pho-clip")?.lifecycleState, "active");
  });

  it("gates shares on the KOTOBA-164 consent scope", () => {
    const rt = fresh();
    const base = { shareId: "share-z", photoId: "pho-beach", granteeKind: "person", granteePersonId: "person-synthetic-a", sharedAt: FIXED_NOW };
    assert.match(rt.submit("share-photo", { ...base, ...CONSENT, consentScope: "confirm" }).reason ?? "", /scope mismatch/);
    assert.match(rt.submit("share-photo", { ...base, ...CONSENT, consentReceiptId: "not-a-receipt" }).reason ?? "", /malformed/);
    assert.match(rt.submit("share-photo", { ...base, ...CONSENT, granteePersonId: undefined }).reason ?? "", /granteePersonId/);
    assert.equal(rt.submit("share-photo", { ...base, ...CONSENT }).ok, true);
  });
});
