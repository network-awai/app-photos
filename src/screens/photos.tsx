// 写真: every photo by day, with a period filter (Function photosByDateRange)
// and adding a photo that is already saved in Awai Drive (import-photo).
import { importPhoto, Photo, photosByDateRange } from "@app/osdk";
import { useOsdkObjects } from "@osdk/react";
import { useMemo, useState } from "react";
import { useFunctionObjects } from "../osdk/useFunctionObjects";
import { AppBar, Button, Chip, Dialog, Field, Loading, newId, useAction } from "../ui/kit";
import { PhotoGrid, type PhotoObj } from "./common";

export type Nav =
  | { kind: "photo"; photoId: string; albumId?: string }
  | { kind: "album"; albumId: string }
  | { kind: "person"; faceGroupId: string }
  | { kind: "drive-file"; hozonFileId: string };

type Period = "all" | "month" | "year" | "custom";

function range(period: Period, from: string, to: string): { start: string; end: string } | undefined {
  const now = new Date();
  if (period === "month") return { start: new Date(now.getFullYear(), now.getMonth(), 1).toISOString(), end: new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString() };
  if (period === "year") return { start: new Date(now.getFullYear(), 0, 1).toISOString(), end: new Date(now.getFullYear() + 1, 0, 1).toISOString() };
  if (period === "custom" && from && to) {
    const end = new Date(to);
    end.setDate(end.getDate() + 1);
    return { start: new Date(from).toISOString(), end: end.toISOString() };
  }
  return undefined;
}

export function PhotosScreen({ go }: { go: (n: Nav) => void }) {
  const [period, setPeriod] = useState<Period>("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [adding, setAdding] = useState(false);
  const r = useMemo(() => range(period, from, to), [period, from, to]);
  const all = useOsdkObjects(Photo, { where: { lifecycleState: "active" }, orderBy: { capturedAt: "desc" } });
  const ranged = useFunctionObjects(photosByDateRange, Photo, { params: r ?? { start: "", end: "" }, dependsOn: [Photo], enabled: Boolean(r) });
  const photos = (r ? ranged.data : all.data) as PhotoObj[] | undefined;
  return (
    <>
      <AppBar
        title="写真"
        actions={
          <button type="button" className="icon-button" aria-label="写真を追加" onClick={() => setAdding(true)}>
            ＋
          </button>
        }
      />
      <main className="app-main">
        <div className="chips" role="group" aria-label="期間">
          <Chip selected={period === "all"} onClick={() => setPeriod("all")}>すべて</Chip>
          <Chip selected={period === "month"} onClick={() => setPeriod("month")}>今月</Chip>
          <Chip selected={period === "year"} onClick={() => setPeriod("year")}>今年</Chip>
          <Chip selected={period === "custom"} onClick={() => setPeriod("custom")}>期間を指定</Chip>
        </div>
        {period === "custom" ? (
          <div className="toolbar">
            <Field label="開始日">{(id) => <input id={id} type="date" value={from} onChange={(e) => setFrom(e.target.value)} />}</Field>
            <Field label="終了日">{(id) => <input id={id} type="date" value={to} onChange={(e) => setTo(e.target.value)} />}</Field>
          </div>
        ) : null}
        {!photos && (all.isLoading || ranged.isLoading) ? <Loading what="写真" /> : null}
        <PhotoGrid photos={photos} onOpen={(p) => go({ kind: "photo", photoId: p.photoId })} empty={r ? "この期間の写真はありません。" : "写真はまだありません。"} />
      </main>
      {adding ? <ImportDialog onClose={() => setAdding(false)} /> : null}
    </>
  );
}

function ImportDialog({ onClose }: { onClose: () => void }) {
  const run = useAction(importPhoto);
  const [hozonFileId, setHozonFileId] = useState("");
  const [name, setName] = useState("");
  const [kind, setKind] = useState("photo");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));
  const submit = async () => {
    const sha = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
    const ok = await run.run(
      {
        photoId: newId("pho"),
        fileName: name.trim(),
        mimeType: kind === "video" ? "video/mp4" : "image/jpeg",
        mediaKind: kind,
        widthPx: 4000,
        heightPx: 3000,
        sizeBytes: 2_500_000,
        contentSha256: sha,
        capturedAt: new Date(date).toISOString(),
        hozonFileId: hozonFileId.trim(),
      },
      "写真を追加しました",
    );
    if (ok) onClose();
  };
  return (
    <Dialog
      title="写真を追加"
      onClose={onClose}
      footer={
        <>
          <Button kind="text" onClick={onClose}>キャンセル</Button>
          <Button kind="primary" disabled={!name.trim() || !hozonFileId.trim() || run.pending} onClick={submit}>追加</Button>
        </>
      }
    >
      <p className="awai-muted awai-caption">Awai Drive に保存済みのファイルを、写真として一覧に加えます。</p>
      <Field label="Awai Drive のファイル ID">{(id) => <input id={id} value={hozonFileId} maxLength={120} autoCapitalize="none" onChange={(e) => setHozonFileId(e.target.value)} />}</Field>
      <Field label="ファイル名">{(id) => <input id={id} value={name} maxLength={160} onChange={(e) => setName(e.target.value)} />}</Field>
      <Field label="種類">
        {(id) => (
          <select id={id} value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="photo">写真</option>
            <option value="video">動画</option>
          </select>
        )}
      </Field>
      <Field label="撮影日時">{(id) => <input id={id} type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />}</Field>
    </Dialog>
  );
}
