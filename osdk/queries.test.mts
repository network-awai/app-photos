// One test per Function (query type), on synthetic fixtures.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { REPO_FULL_NAME } from "./constants.mts";
import { QUERIES } from "./domain.mts";
import { FIXED_NOW, seedFixture } from "./fixtures.mts";
import { createDomainOsdkRuntime, type DomainOsdkRuntime } from "./runtime.mts";

const fresh = () => seedFixture(createDomainOsdkRuntime({ now: () => FIXED_NOW }));
const ids = (rt: DomainOsdkRuntime, query: string, params: Record<string, unknown> = {}, key = "entryId") => {
  const r = rt.query(query, params);
  assert.equal(r.ok, true, r.reason);
  return (r.value ?? []).map((row) => row[key]);
};

const QUERY_TESTS: Record<string, () => void> = {
  photosByDateRange: () => {
    const rt = fresh();
    const range = (start: string, end: string) => ids(rt, "photosByDateRange", { start, end }, "photoId");
    assert.deepEqual(range("2026-07-01T00:00:00.000Z", "2026-09-01T00:00:00.000Z"), ["pho-mountain", "pho-beach"]);
    assert.deepEqual(range("2026-07-01T10:00:00.000Z", "2026-07-01T10:00:00.001Z"), ["pho-beach"], "start is inclusive");
    assert.deepEqual(range("2026-06-01T00:00:00.000Z", "2026-07-01T10:00:00.000Z"), [], "end is exclusive");
    rt.submit("trash-photo", { photoId: "pho-mountain", lifecycleState: "trashed" });
    assert.deepEqual(range("2026-07-01T00:00:00.000Z", "2026-09-01T00:00:00.000Z"), ["pho-beach"]);
    assert.equal(rt.query("photosByDateRange", { start: "yesterday", end: "2026-09-01T00:00:00.000Z" }).ok, false);
  },
  albumContents: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "albumContents", { albumId: "alb-summer" }, "photoId"), ["pho-beach", "pho-mountain"]);
    rt.submit("trash-photo", { photoId: "pho-beach", lifecycleState: "trashed" });
    assert.deepEqual(ids(rt, "albumContents", { albumId: "alb-summer" }, "photoId"), ["pho-mountain"]);
  },
  photosOfPerson: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "photosOfPerson", { faceGroupId: "face-a" }, "photoId"), ["pho-party", "pho-beach"]);
    assert.deepEqual(ids(rt, "photosOfPerson", { faceGroupId: "face-b" }, "photoId"), ["pho-party"]);
  },
  photosOfContact: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "photosOfContact", { personId: "person-synthetic-a" }, "photoId"), ["pho-party", "pho-beach"]);
    assert.deepEqual(ids(rt, "photosOfContact", { personId: "person-synthetic-b" }, "photoId"), []);
  },
  favoritePhotos: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "favoritePhotos", {}, "photoId"), ["pho-party", "pho-mountain"]);
    rt.submit("unfavorite-photo", { photoId: "pho-party", isFavorite: false });
    assert.deepEqual(ids(rt, "favoritePhotos", {}, "photoId"), ["pho-mountain"]);
  },
  trashedPhotos: () => {
    const rt = fresh();
    rt.submit("trash-photo", { photoId: "pho-beach", lifecycleState: "trashed", trashedAt: "2026-12-10T00:00:00.000Z" });
    rt.submit("trash-photo", { photoId: "pho-clip", lifecycleState: "trashed", trashedAt: "2026-12-11T00:00:00.000Z" });
    assert.deepEqual(ids(rt, "trashedPhotos", {}, "photoId"), ["pho-clip", "pho-beach"]);
  },
};

describe(`${REPO_FULL_NAME} query types (Functions)`, () => {
  it("has a test for every Function", () => {
    assert.deepEqual(Object.keys(QUERY_TESTS).sort(), QUERIES.map((q) => q.apiName).sort());
  });
  for (const [name, test] of Object.entries(QUERY_TESTS)) it(name, test);
});
