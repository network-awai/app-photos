// Shashin parts: photo tiles (no image bytes are stored in the ontology, so a
// tile shows a colour from the content hash, the media kind and rotation),
// the date-grouped grid and pickers.
import { Album, Edit, Photo } from "@app/osdk";
import type { Osdk } from "@osdk/client";
import { useOsdkObjects } from "@osdk/react";
import { useMemo, useState } from "react";
import { Button, Dialog, Empty, formatDay } from "../ui/kit";

export type PhotoObj = Osdk.Instance<Photo>;
export type AlbumObj = Osdk.Instance<Album>;

/** Rotation from the applied orient edits (each adds its degrees). */
export function useRotation(photoIds: readonly string[]) {
  const { data } = useOsdkObjects(Edit, { where: { editKind: "orient", editState: "applied" } });
  return useMemo(() => {
    const ids = new Set(photoIds);
    const map = new Map<string, number>();
    for (const e of data ?? []) if (ids.has(String(e.photoId))) map.set(String(e.photoId), ((map.get(String(e.photoId)) ?? 0) + Number(e.rotationDegrees)) % 360);
    return map;
  }, [data, photoIds]);
}

const hue = (sha: unknown) => Number.parseInt(String(sha ?? "0").slice(0, 1), 16) % 8;

export function PhotoTile({ photo, rotation = 0, onOpen, pressed, label }: { photo: PhotoObj; rotation?: number; onOpen: () => void; pressed?: boolean; label?: string }) {
  const name = label ?? `${photo.mediaKind === "video" ? "動画" : "写真"} ${formatDay(photo.capturedAt)} ${photo.fileName}`;
  return (
    <button type="button" className={`tile tile--h${hue(photo.contentSha256)}`} onClick={onOpen} aria-label={name} aria-pressed={pressed}>
      <span className={`tile__art rot-${rotation}`} aria-hidden="true">
        {photo.mediaKind === "video" ? "▶" : "▲"}
      </span>
      {photo.isFavorite ? (
        <span className="tile__badge" aria-hidden="true">
          ♥
        </span>
      ) : null}
    </button>
  );
}

/** Photos grouped by capture day, newest first. */
export function PhotoGrid({ photos, onOpen, empty }: { photos: PhotoObj[] | undefined; onOpen: (p: PhotoObj) => void; empty: string }) {
  const ids = useMemo(() => (photos ?? []).map((p) => p.photoId), [photos]);
  const rotation = useRotation(ids);
  const groups = useMemo(() => {
    const map = new Map<string, PhotoObj[]>();
    for (const p of photos ?? []) {
      const day = formatDay(p.capturedAt);
      map.set(day, [...(map.get(day) ?? []), p]);
    }
    return [...map];
  }, [photos]);
  if (!photos) return null;
  if (photos.length === 0) return <Empty>{empty}</Empty>;
  return (
    <>
      {groups.map(([day, list]) => (
        <section key={day} aria-label={day} className="section-stack">
          <h2 className="section-title">{day}</h2>
          <div className="grid">
            {list.map((p) => (
              <PhotoTile key={p.photoId} photo={p} rotation={rotation.get(p.photoId)} onOpen={() => onOpen(p)} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

/** A plain grid in the given order (album order, Function order). */
export function PhotoStrip({ photos, onOpen, empty }: { photos: PhotoObj[] | undefined; onOpen: (p: PhotoObj) => void; empty: string }) {
  const ids = useMemo(() => (photos ?? []).map((p) => p.photoId), [photos]);
  const rotation = useRotation(ids);
  if (!photos) return null;
  if (photos.length === 0) return <Empty>{empty}</Empty>;
  return (
    <div className="grid">
      {photos.map((p) => (
        <PhotoTile key={p.photoId} photo={p} rotation={rotation.get(p.photoId)} onOpen={() => onOpen(p)} />
      ))}
    </div>
  );
}

export function AlbumPicker({ onPick, onClose }: { onPick: (a: AlbumObj) => Promise<boolean>; onClose: () => void }) {
  const { data } = useOsdkObjects(Album, { orderBy: { title: "asc" } });
  const [busy, setBusy] = useState(false);
  return (
    <Dialog title="アルバムに追加" onClose={onClose} footer={<Button kind="text" onClick={onClose}>キャンセル</Button>}>
      {data && data.length === 0 ? <Empty>アルバムがありません。「アルバム」から作成してください。</Empty> : null}
      <ul className="row-list">
        {(data ?? []).map((a) => (
          <li key={a.albumId} className="row">
            <span className="row__icon" aria-hidden="true">▦</span>
            <button
              type="button"
              className="row__main"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                const ok = await onPick(a);
                setBusy(false);
                if (ok) onClose();
              }}
            >
              <span className="row__title">{a.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
