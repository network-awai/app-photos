// Shashin's OSDK React screen: a thumbnail list by capture day plus a photo
// detail pane. Reads use public @osdk/react hooks over the generated client;
// writes validate first and execute second with the returned receipt bound.
import type { Osdk } from "@osdk/client";
import { useOsdkAction, useOsdkObject, useOsdkObjects } from "@osdk/react";
import { ActionButton, Dialog as OsdkDialog, SkeletonBar } from "@osdk/react-components/primitives";
import { Button, Card, Container, Field, Heading, Stack, Status } from "@awai/ui/react";
import { useEffect, useMemo, useState } from "react";
import { favoritePhoto, importPhoto, Photo, PhotoMetadata, sharePhoto, trashPhoto, unfavoritePhoto } from "@app/osdk";
import { SHARE_SELECTOR, shareThroughCanonicalConsent } from "./consent.js";
import { displayedDimensions } from "./photoOrientation.js";

export type ScreenState = "loading" | "empty" | "denied" | "error" | "stale" | "unknown";

export interface PhotoScreenProps { forcedState?: ScreenState; onStateAction?: () => void; onNavigate?: () => void; }
type PhotoObj = Osdk.Instance<Photo>;

export const STATE_COPY: Record<ScreenState, { title: string; detail: string }> = {
  loading: { title: "写真を読み込んでいます。", detail: "読み込みが終わるまで、件数や内容は表示しません。" },
  empty: { title: "写真はまだありません。", detail: "Awai Drive に保存済みの写真を追加すると、ここに表示されます。" },
  denied: { title: "写真を表示できません。", detail: "この端末では、写真を見る許可がありません。" },
  error: { title: "写真を読み込めませんでした。", detail: "再読み込みして、もう一度お試しください。" },
  stale: { title: "写真が古い可能性があります。", detail: "読み込み済みの内容は残していますが、最新とは確認できません。" },
  unknown: { title: "写真の状態を確認できません。", detail: "値が未確認のため、件数や内容は表示しません。" },
};

function stateFromError(error: unknown): ScreenState {
  const status = (error as { status?: number; code?: string } | null)?.status;
  const code = (error as { code?: string } | null)?.code;
  if (status === 401 || status === 403 || code === "PERMISSION_DENIED" || code === "DENIED") return "denied";
  if (status === 503 || status === 504 || code === "STALE") return "stale";
  if (status === 502 || code === "UNKNOWN") return "unknown";
  return "error";
}

function formatDay(value: unknown): string {
  const ms = Date.parse(String(value ?? ""));
  if (!Number.isFinite(ms)) return "日付なし";
  return new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "long", day: "numeric", weekday: "short" }).format(ms);
}

function formatBytes(value: unknown): string {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) return "—";
  if (n < 1000) return `${n} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let v = n / 1000;
  let i = 0;
  while (v >= 1000 && i < units.length - 1) { v /= 1000; i++; }
  return `${v >= 100 ? Math.round(v) : v.toFixed(1)} ${units[i]}`;
}

export function PhotoScreen({ forcedState, onStateAction, onNavigate }: PhotoScreenProps) {
  if (forcedState) return <PhotoStateView state={forcedState} onAction={onStateAction} />;
  return <PhotoWorkspace onNavigate={onNavigate} />;
}

export function PhotoStateView({ state, onAction }: { state: ScreenState; onAction?: () => void }) {
  const copy = STATE_COPY[state];
  return (
    <Container className="shashin-shell" data-state={state}>
      <Stack>
        <Heading level={1}>写真</Heading>
        <Status>{state}</Status>
        <Card>
          <Heading level={2}>{copy.title}</Heading>
          <p>{copy.detail}</p>
          {state === "loading" ? <SkeletonBar width="72%" height={16} /> : null}
          {state === "error" || state === "stale" || state === "unknown" ? <Button onClick={onAction ?? (() => window.location.reload())}>再読み込み</Button> : null}
          {state === "empty" ? <p>追加した写真は、ここに一覧で表示されます。</p> : null}
        </Card>
      </Stack>
    </Container>
  );
}

function PhotoWorkspace({ onNavigate }: { onNavigate?: () => void }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [period, setPeriod] = useState<"all" | "month" | "year" | "custom">("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [state, setState] = useState<ScreenState | "ready">("loading");
  const photos = useOsdkObjects(Photo, { where: { lifecycleState: "active" }, orderBy: { capturedAt: "desc" }, pageSize: 200 });
  const detail = useOsdkObject(Photo, selectedId ?? "", Boolean(selectedId));
  const metadata = useOsdkObjects(PhotoMetadata, { where: { photoId: selectedId ?? "" }, enabled: Boolean(selectedId) });
  const importAction = useOsdkAction(importPhoto);
  const favorite = useOsdkAction(favoritePhoto);
  const unfavorite = useOsdkAction(unfavoritePhoto);
  const trash = useOsdkAction(trashPhoto);
  const share = useOsdkAction(sharePhoto);

  useEffect(() => {
    if (photos.isLoading) setState("loading");
    else if (photos.error) setState(stateFromError(photos.error));
    else if (photos.data && photos.data.length === 0) setState("empty");
    else if (photos.data) setState("ready");
  }, [photos.data, photos.error, photos.isLoading]);

  async function runAction(action: typeof importAction, params: Record<string, unknown>) {
    const validation = await action.validateAction(params as never);
    if (!validation || (validation as { result?: string }).result !== "VALID") return false;
    await action.applyAction(params as never);
    return true;
  }

  async function importPhotoFromDrive() {
    const ok = await runAction(importAction, {
      photoId: `pho-${Date.now()}`,
      fileName: "写真",
      mimeType: "image/jpeg",
      mediaKind: "photo",
      widthPx: 4000,
      heightPx: 3000,
      sizeBytes: 2_500_000,
      contentSha256: "0".repeat(64),
      capturedAt: new Date().toISOString(),
      hozonFileId: "file-demo",
    });
    if (ok) setAdding(false);
  }

  async function toggleFavorite(photo: PhotoObj) {
    const action = photo.isFavorite ? unfavorite : favorite;
    await runAction(action, { objectToModifyParameter: photo.photoId, isFavorite: !photo.isFavorite });
  }

  async function moveToTrash(photo: PhotoObj) {
    const ok = await runAction(trash, { objectToModifyParameter: photo.photoId, lifecycleState: "trashed" });
    if (ok) setSelectedId(null);
  }

  async function shareSelected(photo: PhotoObj) {
    await shareThroughCanonicalConsent({ photoId: photo.photoId, granteeKind: "link" }, async () =>
      runAction(share, { shareId: `share-${Date.now()}`, photoId: photo.photoId, granteeKind: "link", sharedAt: new Date().toISOString() }),
    );
  }

  const range = useMemo(() => {
    const now = new Date();
    if (period === "month") return { start: new Date(now.getFullYear(), now.getMonth(), 1).toISOString(), end: new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString() };
    if (period === "year") return { start: new Date(now.getFullYear(), 0, 1).toISOString(), end: new Date(now.getFullYear() + 1, 0, 1).toISOString() };
    if (period === "custom" && from && to) {
      const end = new Date(to);
      end.setDate(end.getDate() + 1);
      return { start: new Date(from).toISOString(), end: end.toISOString() };
    }
    return undefined;
  }, [period, from, to]);
  const visiblePhotos = photos.data?.filter((photo) => {
    if (!range) return true;
    const captured = Date.parse(String(photo.capturedAt));
    return captured >= Date.parse(range.start) && captured < Date.parse(range.end);
  });
  const groups = useMemo(() => {
    const map = new Map<string, PhotoObj[]>();
    for (const photo of visiblePhotos ?? []) {
      const day = formatDay(photo.capturedAt);
      map.set(day, [...(map.get(day) ?? []), photo]);
    }
    return [...map];
  }, [visiblePhotos]);

  const selected = detail.object ?? photos.data?.find((photo) => photo.photoId === selectedId);
  const meta = metadata.data?.[0];
  const dimensions = displayedDimensions({ width: selected?.widthPx, height: selected?.heightPx, orientation: meta?.exifOrientation });

  if (state !== "ready") return <PhotoStateView state={state} onAction={() => void photos.refetch()} />;

  return (
    <Container className="shashin-shell awai-native-host" data-state={state}>
      <Stack>
        <Heading level={1}>写真</Heading>
        <Status>{state}</Status>
        <div className="shashin-toolbar">
          <ActionButton variant="primary" onClick={() => setAdding(true)} disabled={importAction.isPending}>写真を追加</ActionButton>
          <Button onClick={() => void photos.refetch()}>再読み込み</Button>
        </div>
        <div className="chips" role="group" aria-label="期間">
          <ActionButton className="chip" aria-pressed={period === "all"} onClick={() => setPeriod("all")}>すべて</ActionButton>
          <ActionButton className="chip" aria-pressed={period === "month"} onClick={() => setPeriod("month")}>今月</ActionButton>
          <ActionButton className="chip" aria-pressed={period === "year"} onClick={() => setPeriod("year")}>今年</ActionButton>
          <ActionButton className="chip" aria-pressed={period === "custom"} onClick={() => setPeriod("custom")}>期間を指定</ActionButton>
        </div>
        {period === "custom" ? (
          <div className="shashin-toolbar">
            <Field id="photo-from" label="開始日">{(attributes) => <input {...attributes} type="date" value={from} onChange={(event) => setFrom(event.target.value)} />}</Field>
            <Field id="photo-to" label="終了日">{(attributes) => <input {...attributes} type="date" value={to} onChange={(event) => setTo(event.target.value)} />}</Field>
          </div>
        ) : null}
        <div className="shashin-layout">
          <Card className="shashin-list">
            <Heading level={2}>写真一覧</Heading>
            {photos.isLoading ? <SkeletonBar width="100%" height={20} /> : null}
            {groups.map(([day, items]) => (
              <section key={day} aria-label={day}>
                <h3 className="shashin-day">{day}</h3>
                <ul className="shashin-grid">
                  {items.map((photo) => (
                    <li key={photo.photoId}>
                      <button type="button" className="shashin-thumb" aria-current={photo.photoId === selectedId ? "page" : undefined} onClick={() => setSelectedId(photo.photoId)}>
                        <span aria-hidden="true">{photo.mediaKind === "video" ? "▶" : "▲"}</span>
                        <span>{photo.fileName}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </Card>
          <Card className="shashin-detail">
            <Heading level={2}>写真の詳細</Heading>
            {selected ? (
              <Stack>
                <p>{selected.fileName}</p>
                <p>{formatDay(selected.capturedAt)}</p>
                <p>{dimensions ? `${dimensions[0]} × ${dimensions[1]}` : "大きさは未確認です。"}</p>
                <p>{formatBytes(selected.sizeBytes)}</p>
                <div className="shashin-toolbar">
                  <Button onClick={() => void toggleFavorite(selected)}>{selected.isFavorite ? "お気に入りから外す" : "お気に入りに追加"}</Button>
                  <Button onClick={() => void shareSelected(selected)}>共有する</Button>
                  <Button onClick={() => void moveToTrash(selected)}>ゴミ箱へ移動</Button>
                </div>
              </Stack>
            ) : <p>一覧から写真を選んでください。</p>}
          </Card>
        </div>
      </Stack>
      <OsdkDialog isOpen={adding} onOpenChange={setAdding} title="写真を追加" footer={<ActionButton variant="primary" onClick={() => void importPhotoFromDrive()} disabled={importAction.isPending}>追加する</ActionButton>}>
        <Field id="photo-file-id" label="Awai Drive のファイル ID" hint="保存済みの写真ファイルを選びます。">
          {(attributes) => <input {...attributes} defaultValue="file-demo" />}
        </Field>
      </OsdkDialog>
    </Container>
  );
}

export { createShareBroker, SHARE_SELECTOR } from "./consent.js";
