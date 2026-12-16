// One photo: view, details (PhotoMetadata), favourite, rotate and filters
// (Edit), date fixes, albums, people tags, sharing with the consent step,
// trash, and opening the file in Awai Drive.
import {
  AlbumItem,
  addPhotoToAlbum,
  applyEdit,
  correctCaptureDate,
  Edit,
  extractPhotoMetadata,
  FaceGroup,
  FaceTag,
  favoritePhoto,
  flagFallbackDate,
  Photo,
  PhotoMetadata,
  removePhotoFromAlbum,
  revertEdit,
  revokeShare,
  setAlbumCover,
  Share,
  sharePhoto,
  tagFace,
  trashPhoto,
  unfavoritePhoto,
  untagFace,
} from "@app/osdk";
import { useOsdkObject, useOsdkObjects } from "@osdk/react";
import { useState } from "react";
import { AppBar, Button, Confirm, Dialog, Empty, Field, Loading, formatBytes, formatDateTime, newId, nowIso, useAction, useOpenInApp } from "../ui/kit";
import { AlbumPicker, PhotoTile, useRotation, type PhotoObj } from "./common";
import { ShareDialog } from "./share";

const DATE_SOURCE: Readonly<Record<string, string>> = {
  exif: "カメラの記録",
  "file-modified": "ファイルの更新日時",
  fallback: "推定（不確か）",
  user: "手で修正",
};
const FILTERS = [
  ["vivid", "鮮やか"],
  ["mono", "モノクロ"],
  ["warm", "暖色"],
] as const;
const EDIT_LABEL: Readonly<Record<string, string>> = { orient: "回転", crop: "切り抜き", filter: "フィルター", adjust: "調整" };

export function PhotoScreen({ photoId, albumId, onBack }: { photoId: string; albumId?: string; onBack: () => void }) {
  const { object: photo, isLoading } = useOsdkObject(Photo, photoId);
  const { data: metas } = useOsdkObjects(PhotoMetadata, { where: { photoId } });
  const { data: edits } = useOsdkObjects(Edit, { where: { photoId }, orderBy: { appliedAt: "desc" } });
  const { data: tags } = useOsdkObjects(FaceTag, { where: { photoId } });
  const { data: groups } = useOsdkObjects(FaceGroup);
  const { data: shares } = useOsdkObjects(Share, { where: { photoId, shareState: "active" } });
  const { data: albumItems } = useOsdkObjects(AlbumItem, { where: { albumId: albumId ?? "", photoId }, enabled: Boolean(albumId) });
  const rotation = useRotation([photoId]).get(photoId) ?? 0;
  const [dialog, setDialog] = useState<"album" | "tag" | "share" | "date" | "trash" | "filter" | null>(null);

  const fav = useAction(favoritePhoto);
  const unfav = useAction(unfavoritePhoto);
  const edit = useAction(applyEdit);
  const revert = useAction(revertEdit);
  const extract = useAction(extractPhotoMetadata);
  const flag = useAction(flagFallbackDate);
  const correct = useAction(correctCaptureDate);
  const addToAlbum = useAction(addPhotoToAlbum);
  const removeFromAlbum = useAction(removePhotoFromAlbum);
  const cover = useAction(setAlbumCover);
  const tag = useAction(tagFace);
  const untag = useAction(untagFace);
  const share = useAction(sharePhoto);
  const revoke = useAction(revokeShare);
  const trash = useAction(trashPhoto);
  const openInApp = useOpenInApp();

  if (!photo) return isLoading ? <Loading what="写真" /> : <p className="app-main">写真が見つかりません。</p>;
  const meta = metas?.[0];
  const trashed = photo.lifecycleState === "trashed";
  const groupLabel = (id: unknown) => groups?.find((g) => g.faceGroupId === id)?.label ?? "不明な人物";

  const readMetadata = () =>
    extract.run(
      { metadataId: newId("meta"), photoId, capturedAt: photo.capturedAt, dateSource: "file-modified", hasLocation: false, exifOrientation: 1 },
      "撮影情報を読み取りました",
    );

  return (
    <>
      <AppBar
        title={photo.mediaKind === "video" ? "動画" : "写真"}
        onBack={onBack}
        actions={
          !trashed ? (
            <button
              type="button"
              className="icon-button"
              aria-pressed={photo.isFavorite === true}
              aria-label={photo.isFavorite ? "お気に入りから外す" : "お気に入りに追加"}
              onClick={() =>
                photo.isFavorite
                  ? unfav.run({ objectToModifyParameter: photoId, isFavorite: false }, "お気に入りから外しました")
                  : fav.run({ objectToModifyParameter: photoId, isFavorite: true }, "お気に入りに追加しました")
              }
            >
              {photo.isFavorite ? "♥" : "♡"}
            </button>
          ) : null
        }
      />
      <main className="app-main">
        <div className="viewer">
          <PhotoTile photo={photo as PhotoObj} rotation={rotation} onOpen={() => {}} label={`${photo.fileName}（回転 ${rotation} 度）`} />
        </div>
        {trashed ? <p className="banner">この写真はゴミ箱にあります。「ライブラリ」のゴミ箱から元に戻せます。</p> : null}
        {!trashed ? (
          <div className="toolbar">
            <Button onClick={() => edit.run({ editId: newId("edit"), photoId, editKind: "orient", rotationDegrees: 90, appliedAt: nowIso() }, "右に回転しました")}>右に回転</Button>
            <Button onClick={() => setDialog("filter")}>フィルター</Button>
            <Button onClick={() => setDialog("share")}>共有</Button>
            <Button onClick={() => setDialog("album")}>アルバムに追加</Button>
            <Button onClick={() => setDialog("tag")}>人物をタグ付け</Button>
            <Button onClick={() => openInApp("hozon", { objectType: "File", primaryKey: String(photo.hozonFileId) })}>Awai Drive で開く</Button>
            {albumId && albumItems?.[0] ? (
              <>
                <Button onClick={() => cover.run({ objectToModifyParameter: albumId, coverPhotoId: photoId }, "アルバムの表紙にしました")}>表紙にする</Button>
                <Button
                  kind="text"
                  onClick={async () => {
                    if (await removeFromAlbum.run({ objectToDeleteParameter: albumItems[0].albumItemId }, "アルバムから外しました")) onBack();
                  }}
                >
                  アルバムから外す
                </Button>
              </>
            ) : null}
            <Button kind="text" onClick={() => setDialog("trash")}>ゴミ箱へ移動</Button>
          </div>
        ) : null}

        <section className="awai-card" aria-labelledby="info-title">
          <h2 id="info-title" className="awai-heading">情報</h2>
          <dl className="detail-list">
            <dt>撮影日時</dt>
            <dd>{formatDateTime(meta?.capturedAt ?? photo.capturedAt)}</dd>
            <dt>日付の出どころ</dt>
            <dd>{meta ? (DATE_SOURCE[String(meta.dateSource)] ?? meta.dateSource) : "未確認"}</dd>
            <dt>ファイル</dt>
            <dd>{photo.fileName}</dd>
            <dt>大きさ</dt>
            <dd>
              {photo.widthPx} × {photo.heightPx}・{formatBytes(photo.sizeBytes)}
            </dd>
            {meta?.cameraMake || meta?.cameraModel ? (
              <>
                <dt>カメラ</dt>
                <dd>{[meta.cameraMake, meta.cameraModel].filter(Boolean).join(" ")}</dd>
              </>
            ) : null}
            <dt>位置情報</dt>
            <dd>{meta?.hasLocation ? "あり" : "なし"}</dd>
          </dl>
          {!trashed ? (
            <div className="toolbar">
              {!meta ? <Button onClick={readMetadata}>撮影情報を読み取る</Button> : <Button onClick={() => setDialog("date")}>日付を修正</Button>}
              {meta && (meta.dateSource === "exif" || meta.dateSource === "file-modified") ? (
                <Button kind="text" onClick={() => flag.run({ objectToModifyParameter: meta.metadataId, dateSource: "fallback", capturedAt: meta.capturedAt }, "日付を「不確か」にしました")}>
                  日付が不確かと記録
                </Button>
              ) : null}
            </div>
          ) : null}
        </section>

        <section className="awai-card" aria-labelledby="people-title">
          <h2 id="people-title" className="awai-heading">写っている人</h2>
          {tags && tags.length === 0 ? <Empty>タグ付けされた人はいません。</Empty> : null}
          <ul className="row-list">
            {(tags ?? []).map((t) => (
              <li key={t.faceTagId} className="row">
                <span className="row__icon" aria-hidden="true">☺</span>
                <span className="row__main">
                  <span className="row__title">{groupLabel(t.faceGroupId)}</span>
                  <span className="row__meta">{t.confirmed ? "確認済み" : "候補"}</span>
                </span>
                <button type="button" className="small-button" onClick={() => untag.run({ objectToDeleteParameter: t.faceTagId }, "タグを外しました")}>
                  タグを外す
                </button>
              </li>
            ))}
          </ul>
        </section>

        {shares && shares.length > 0 ? (
          <section className="awai-card" aria-labelledby="share-title">
            <h2 id="share-title" className="awai-heading">共有中</h2>
            <ul className="row-list">
              {shares.map((s) => (
                <li key={s.shareId} className="row">
                  <span className="row__icon" aria-hidden="true">⇪</span>
                  <span className="row__main">
                    <span className="row__title">{s.granteeKind === "link" ? "リンクを知っている人" : `連絡先 ${s.granteePersonId}`}</span>
                    <span className="row__meta">{formatDateTime(s.sharedAt)} から</span>
                  </span>
                  <button type="button" className="small-button" onClick={() => revoke.run({ objectToModifyParameter: s.shareId, shareState: "revoked" }, "共有をやめました")}>
                    共有をやめる
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {edits && edits.length > 0 ? (
          <section className="awai-card" aria-labelledby="edit-title">
            <h2 id="edit-title" className="awai-heading">編集の履歴</h2>
            <ul className="row-list">
              {edits.map((e) => (
                <li key={e.editId} className="row">
                  <span className="row__main">
                    <span className="row__title">
                      {EDIT_LABEL[String(e.editKind)] ?? e.editKind}
                      {e.editKind === "orient" ? ` ${e.rotationDegrees} 度` : e.filterName ? `（${FILTERS.find(([k]) => k === e.filterName)?.[1] ?? e.filterName}）` : ""}
                    </span>
                    <span className="row__meta">
                      {formatDateTime(e.appliedAt)}
                      {e.editState === "reverted" ? " · 元に戻し済み" : ""}
                    </span>
                  </span>
                  {e.editState === "applied" ? (
                    <button type="button" className="small-button" onClick={() => revert.run({ objectToModifyParameter: e.editId, editState: "reverted" }, "編集を元に戻しました")}>
                      元に戻す
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>

      {dialog === "album" ? (
        <AlbumPicker onPick={(a) => addToAlbum.run({ albumItemId: newId("item"), albumId: a.albumId, photoId, position: Date.now() % 1_000_000_000, addedAt: nowIso() }, `「${a.title}」に追加しました`)} onClose={() => setDialog(null)} />
      ) : null}
      {dialog === "tag" ? (
        <Dialog title="人物をタグ付け" onClose={() => setDialog(null)} footer={<Button kind="text" onClick={() => setDialog(null)}>閉じる</Button>}>
          {(groups ?? []).length === 0 ? <Empty>人物がいません。「人物」から追加してください。</Empty> : null}
          <ul className="row-list">
            {(groups ?? []).map((g) => (
              <li key={g.faceGroupId} className="row">
                <span className="row__icon" aria-hidden="true">☺</span>
                <button
                  type="button"
                  className="row__main"
                  onClick={async () => {
                    if (await tag.run({ faceTagId: newId("tag"), faceGroupId: g.faceGroupId, photoId, confirmed: true }, `${g.label}をタグ付けしました`)) setDialog(null);
                  }}
                >
                  <span className="row__title">{g.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </Dialog>
      ) : null}
      {dialog === "filter" ? (
        <Dialog title="フィルター" onClose={() => setDialog(null)} footer={<Button kind="text" onClick={() => setDialog(null)}>閉じる</Button>}>
          <div className="toolbar">
            {FILTERS.map(([key, label]) => (
              <Button
                key={key}
                onClick={async () => {
                  if (await edit.run({ editId: newId("edit"), photoId, editKind: "filter", rotationDegrees: 0, filterName: key, appliedAt: nowIso() }, `${label}にしました`)) setDialog(null);
                }}
              >
                {label}
              </Button>
            ))}
          </div>
        </Dialog>
      ) : null}
      {dialog === "date" && meta ? (
        <DateDialog
          initial={String(meta.capturedAt ?? photo.capturedAt)}
          onSubmit={(iso) => correct.run({ objectToModifyParameter: meta.metadataId, dateSource: "user", capturedAt: iso }, "日付を修正しました")}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "share" ? (
        <ShareDialog
          actionApiName="share-photo"
          what="この写真"
          onShare={(p) => share.run({ shareId: newId("share"), photoId, sharedAt: nowIso(), ...p }, "共有しました")}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "trash" ? (
        <Confirm
          title="ゴミ箱へ移動しますか？"
          body="この写真をゴミ箱へ移動します。ゴミ箱から元に戻せます。"
          confirmLabel="ゴミ箱へ移動"
          onConfirm={async () => {
            const ok = await trash.run({ objectToModifyParameter: photoId, lifecycleState: "trashed" }, "ゴミ箱へ移動しました");
            if (ok) onBack();
            return ok;
          }}
          onClose={() => setDialog(null)}
        />
      ) : null}
    </>
  );
}

function DateDialog({ initial, onSubmit, onClose }: { initial: string; onSubmit: (iso: string) => Promise<boolean>; onClose: () => void }) {
  const ms = Date.parse(initial);
  const local = Number.isFinite(ms) ? new Date(ms - new Date().getTimezoneOffset() * 60_000).toISOString().slice(0, 16) : "";
  const [value, setValue] = useState(local);
  return (
    <Dialog
      title="日付を修正"
      onClose={onClose}
      footer={
        <>
          <Button kind="text" onClick={onClose}>キャンセル</Button>
          <Button
            kind="primary"
            disabled={!value}
            onClick={async () => {
              if (await onSubmit(new Date(value).toISOString())) onClose();
            }}
          >
            保存
          </Button>
        </>
      }
    >
      <Field label="撮影日時">{(id) => <input id={id} type="datetime-local" value={value} onChange={(e) => setValue(e.target.value)} />}</Field>
    </Dialog>
  );
}

/** Awai Drive asked to show one of its files: open the photo made from it. */
export function DriveFileScreen({ hozonFileId, onBack }: { hozonFileId: string; onBack: () => void }) {
  const { data } = useOsdkObjects(Photo, { where: { hozonFileId } });
  const photo = data?.find((p) => p.lifecycleState === "active") ?? data?.[0];
  if (photo) return <PhotoScreen photoId={photo.photoId} onBack={onBack} />;
  return (
    <>
      <AppBar title="写真" onBack={onBack} />
      <main className="app-main">{data ? <Empty>このファイルはまだ写真に追加されていません。「写真」の＋から追加できます。</Empty> : <Loading what="写真" />}</main>
    </>
  );
}
