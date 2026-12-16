// アルバム, 人物 and ライブラリ (favourites, trash, shares, sample data).
import {
  Album,
  albumContents,
  AlbumItem,
  createAlbum,
  createFaceGroup,
  deleteAlbum,
  deletePhoto,
  FaceGroup,
  favoritePhotos,
  hideFaceGroup,
  linkFaceGroupToPerson,
  Photo,
  photosOfContact,
  photosOfPerson,
  renameAlbum,
  restorePhoto,
  revokeShare,
  Share,
  shareAlbum,
  trashedPhotos,
} from "@app/osdk";
import { useOsdkObject, useOsdkObjects } from "@osdk/react";
import { useState } from "react";
import { useFunctionObjects } from "../osdk/useFunctionObjects";
import { AppBar, Button, Chip, Confirm, Empty, Loading, TextPrompt, formatDateTime, newId, nowIso, useAction, useOpenInApp } from "../ui/kit";
import { PhotoStrip, PhotoTile, type PhotoObj } from "./common";
import type { Nav } from "./photos";
import { ShareDialog } from "./share";

export function AlbumsScreen({ go }: { go: (n: Nav) => void }) {
  const { data: albums } = useOsdkObjects(Album, { orderBy: { title: "asc" } });
  const { data: items } = useOsdkObjects(AlbumItem);
  const { data: photos } = useOsdkObjects(Photo, { where: { lifecycleState: "active" } });
  const [creating, setCreating] = useState(false);
  const create = useAction(createAlbum);
  const coverOf = (a: { albumId: string; coverPhotoId?: string }) => {
    const id = a.coverPhotoId ?? items?.filter((i) => i.albumId === a.albumId).sort((x, y) => Number(x.position) - Number(y.position))[0]?.photoId;
    return photos?.find((p) => p.photoId === id);
  };
  return (
    <>
      <AppBar title="アルバム" actions={<button type="button" className="icon-button" aria-label="アルバムを作成" onClick={() => setCreating(true)}>＋</button>} />
      <main className="app-main">
        {!albums ? <Loading what="アルバム" /> : null}
        {albums && albums.length === 0 ? <Empty>アルバムはまだありません。</Empty> : null}
        <div className="album-grid">
          {(albums ?? []).map((a) => {
            const cover = coverOf(a as never);
            const count = items?.filter((i) => i.albumId === a.albumId).length ?? 0;
            return (
              <article key={a.albumId} className="album-card">
                {cover ? <PhotoTile photo={cover as PhotoObj} onOpen={() => go({ kind: "album", albumId: a.albumId })} label={`${a.title}の表紙`} /> : <span className="tile tile--empty" aria-hidden="true" />}
                <button type="button" className="row__main" onClick={() => go({ kind: "album", albumId: a.albumId })}>
                  <span className="row__title">{a.title}</span>
                  <span className="row__meta">{count} 枚</span>
                </button>
              </article>
            );
          })}
        </div>
      </main>
      {creating ? (
        <TextPrompt title="アルバムを作成" label="アルバム名" submitLabel="作成" onSubmit={(title) => create.run({ albumId: newId("alb"), title }, "アルバムを作成しました")} onClose={() => setCreating(false)} />
      ) : null}
    </>
  );
}

export function AlbumScreen({ albumId, go, onBack }: { albumId: string; go: (n: Nav) => void; onBack: () => void }) {
  const { object: album } = useOsdkObject(Album, albumId);
  const contents = useFunctionObjects(albumContents, Photo, { params: { albumId }, dependsOn: [AlbumItem, Photo] });
  const { data: shares } = useOsdkObjects(Share, { where: { albumId, shareState: "active" } });
  const [dialog, setDialog] = useState<"rename" | "delete" | "share" | null>(null);
  const rename = useAction(renameAlbum);
  const remove = useAction(deleteAlbum);
  const share = useAction(shareAlbum);
  const revoke = useAction(revokeShare);
  if (!album) return <Loading what="アルバム" />;
  return (
    <>
      <AppBar title={String(album.title)} onBack={onBack} />
      <main className="app-main">
        <div className="toolbar">
          <Button onClick={() => setDialog("share")}>アルバムを共有</Button>
          <Button onClick={() => setDialog("rename")}>名前を変更</Button>
          <Button kind="text" onClick={() => setDialog("delete")}>アルバムを削除</Button>
        </div>
        {shares && shares.length > 0 ? (
          <ul className="row-list" aria-label="共有中">
            {shares.map((s) => (
              <li key={s.shareId} className="row">
                <span className="row__icon" aria-hidden="true">⇪</span>
                <span className="row__main">
                  <span className="row__title">{s.granteeKind === "link" ? "リンクを知っている人" : `連絡先 ${s.granteePersonId}`}</span>
                  <span className="row__meta">{formatDateTime(s.sharedAt)} から共有中</span>
                </span>
                <button type="button" className="small-button" onClick={() => revoke.run({ objectToModifyParameter: s.shareId, shareState: "revoked" }, "共有をやめました")}>
                  共有をやめる
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {contents.isLoading && !contents.data ? <Loading what="写真" /> : null}
        <PhotoStrip photos={contents.data as PhotoObj[] | undefined} onOpen={(p) => go({ kind: "photo", photoId: p.photoId, albumId })} empty="このアルバムに写真はありません。写真を開いて「アルバムに追加」を押してください。" />
      </main>
      {dialog === "rename" ? (
        <TextPrompt title="名前を変更" label="アルバム名" initial={String(album.title)} onSubmit={(title) => rename.run({ objectToModifyParameter: albumId, title }, "名前を変更しました")} onClose={() => setDialog(null)} />
      ) : null}
      {dialog === "delete" ? (
        <Confirm
          title="アルバムを削除しますか？"
          body="アルバムだけを削除します。写真は消えません。先にアルバムの写真を外し、共有をやめてください。"
          confirmLabel="削除"
          destructive
          onConfirm={async () => {
            const ok = await remove.run({ objectToDeleteParameter: albumId }, "アルバムを削除しました");
            if (ok) onBack();
            return ok;
          }}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "share" ? (
        <ShareDialog actionApiName="share-album" what="このアルバム" onShare={(p) => share.run({ shareId: newId("share"), albumId, sharedAt: nowIso(), ...p }, "共有しました")} onClose={() => setDialog(null)} />
      ) : null}
    </>
  );
}

export function PeopleScreen({ go }: { go: (n: Nav) => void }) {
  const [showHidden, setShowHidden] = useState(false);
  const { data: groups } = useOsdkObjects(FaceGroup, { orderBy: { label: "asc" } });
  const [creating, setCreating] = useState(false);
  const create = useAction(createFaceGroup);
  const visible = (groups ?? []).filter((g) => showHidden || !g.isHidden);
  return (
    <>
      <AppBar title="人物" actions={<button type="button" className="icon-button" aria-label="人物を追加" onClick={() => setCreating(true)}>＋</button>} />
      <main className="app-main">
        <div className="chips">
          <Chip selected={showHidden} onClick={() => setShowHidden(!showHidden)}>非表示の人物も表示</Chip>
        </div>
        {groups && visible.length === 0 ? <Empty>人物はまだいません。</Empty> : null}
        <ul className="row-list">
          {visible.map((g) => (
            <li key={g.faceGroupId} className="row">
              <span className="row__icon" aria-hidden="true">☺</span>
              <button type="button" className="row__main" onClick={() => go({ kind: "person", faceGroupId: g.faceGroupId })}>
                <span className="row__title">{g.label}</span>
                <span className="row__meta">
                  {g.renrakusakiPersonId ? "連絡先とつながっています" : "連絡先とは未連携"}
                  {g.isHidden ? " · 非表示" : ""}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </main>
      {creating ? (
        <TextPrompt title="人物を追加" label="名前" submitLabel="追加" onSubmit={(label) => create.run({ faceGroupId: newId("face"), label }, "人物を追加しました")} onClose={() => setCreating(false)} />
      ) : null}
    </>
  );
}

export function PersonScreen({ faceGroupId, go, onBack }: { faceGroupId: string; go: (n: Nav) => void; onBack: () => void }) {
  const { object: group } = useOsdkObject(FaceGroup, faceGroupId);
  const [scope, setScope] = useState<"group" | "contact">("group");
  const personId = String(group?.renrakusakiPersonId ?? "");
  const ofGroup = useFunctionObjects(photosOfPerson, Photo, { params: { faceGroupId }, dependsOn: [Photo] });
  const ofContact = useFunctionObjects(photosOfContact, Photo, { params: { personId }, dependsOn: [Photo, FaceGroup], enabled: Boolean(personId) });
  const [linking, setLinking] = useState(false);
  const link = useAction(linkFaceGroupToPerson);
  const hide = useAction(hideFaceGroup);
  const openInApp = useOpenInApp();
  if (!group) return <Loading what="人物" />;
  const list = scope === "contact" && personId ? ofContact.data : ofGroup.data;
  return (
    <>
      <AppBar title={String(group.label)} onBack={onBack} />
      <main className="app-main">
        <div className="toolbar">
          {personId ? (
            <Button onClick={() => openInApp("renrakusaki", { objectType: "Person", primaryKey: personId })}>連絡先で開く</Button>
          ) : null}
          <Button onClick={() => setLinking(true)}>{personId ? "別の連絡先とつなぐ" : "連絡先とつなぐ"}</Button>
          <Button kind="text" onClick={() => hide.run({ objectToModifyParameter: faceGroupId, isHidden: !group.isHidden }, group.isHidden ? "表示しました" : "非表示にしました")}>
            {group.isHidden ? "表示する" : "非表示にする"}
          </Button>
        </div>
        {personId ? (
          <div className="chips" role="group" aria-label="表示する写真">
            <Chip selected={scope === "group"} onClick={() => setScope("group")}>この人物</Chip>
            <Chip selected={scope === "contact"} onClick={() => setScope("contact")}>連絡先の写真すべて</Chip>
          </div>
        ) : null}
        <PhotoStrip photos={list as PhotoObj[] | undefined} onOpen={(p) => go({ kind: "photo", photoId: p.photoId })} empty="この人が写った写真はありません。" />
      </main>
      {linking ? (
        <TextPrompt
          title="連絡先とつなぐ"
          label="連絡先の ID"
          initial={personId}
          submitLabel="つなぐ"
          onSubmit={(id) => link.run({ objectToModifyParameter: faceGroupId, renrakusakiPersonId: id }, "連絡先とつなぎました")}
          onClose={() => setLinking(false)}
        />
      ) : null}
    </>
  );
}

export function LibraryScreen({ go, onLoadSample, empty }: { go: (n: Nav) => void; onLoadSample: () => Promise<void>; empty: boolean }) {
  const [view, setView] = useState<"favorites" | "trash" | "shared">("favorites");
  const favorites = useFunctionObjects(favoritePhotos, Photo, { params: undefined, dependsOn: [Photo] });
  const trash = useFunctionObjects(trashedPhotos, Photo, { params: undefined, dependsOn: [Photo] });
  const { data: shares } = useOsdkObjects(Share, { where: { shareState: "active" }, orderBy: { sharedAt: "desc" } });
  const { data: albums } = useOsdkObjects(Album);
  const restore = useAction(restorePhoto);
  const remove = useAction(deletePhoto);
  const revoke = useAction(revokeShare);
  const [forever, setForever] = useState<PhotoObj | null>(null);
  return (
    <>
      <AppBar title="ライブラリ" />
      <main className="app-main">
        {empty ? (
          <section className="awai-card">
            <p>まだ写真がありません。動作を試すための合成データ（実在しない写真）を入れられます。</p>
            <div className="toolbar">
              <Button kind="primary" onClick={onLoadSample}>サンプルを入れる</Button>
            </div>
          </section>
        ) : null}
        <div className="chips" role="group" aria-label="表示">
          <Chip selected={view === "favorites"} onClick={() => setView("favorites")}>お気に入り</Chip>
          <Chip selected={view === "shared"} onClick={() => setView("shared")}>共有中</Chip>
          <Chip selected={view === "trash"} onClick={() => setView("trash")}>ゴミ箱</Chip>
        </div>
        {view === "favorites" ? <PhotoStrip photos={favorites.data as PhotoObj[] | undefined} onOpen={(p) => go({ kind: "photo", photoId: p.photoId })} empty="お気に入りはまだありません。" /> : null}
        {view === "shared" ? (
          shares && shares.length === 0 ? (
            <Empty>共有しているものはありません。</Empty>
          ) : (
            <ul className="row-list">
              {(shares ?? []).map((s) => (
                <li key={s.shareId} className="row">
                  <span className="row__icon" aria-hidden="true">⇪</span>
                  <span className="row__main">
                    <span className="row__title">{s.albumId ? `アルバム「${albums?.find((a) => a.albumId === s.albumId)?.title ?? s.albumId}」` : "写真"}</span>
                    <span className="row__meta">
                      {s.granteeKind === "link" ? "リンクを知っている人" : `連絡先 ${s.granteePersonId}`} · {formatDateTime(s.sharedAt)}
                    </span>
                  </span>
                  <button type="button" className="small-button" onClick={() => revoke.run({ objectToModifyParameter: s.shareId, shareState: "revoked" }, "共有をやめました")}>
                    共有をやめる
                  </button>
                </li>
              ))}
            </ul>
          )
        ) : null}
        {view === "trash" ? (
          <>
            <p className="awai-muted awai-caption">ゴミ箱の写真は、完全に削除するまで元に戻せます。</p>
            {trash.data && trash.data.length === 0 ? <Empty>ゴミ箱は空です。</Empty> : null}
            <ul className="row-list">
              {((trash.data ?? []) as PhotoObj[]).map((p) => (
                <li key={p.photoId} className="row">
                  <span className="row__main">
                    <span className="row__title">{p.fileName}</span>
                    <span className="row__meta">{formatDateTime(p.trashedAt)} に削除</span>
                  </span>
                  <span className="row__actions">
                    <button type="button" className="small-button" onClick={() => restore.run({ objectToModifyParameter: p.photoId, lifecycleState: "active" }, "元に戻しました")}>
                      元に戻す
                    </button>
                    <button type="button" className="small-button" data-destructive="true" onClick={() => setForever(p)}>
                      完全に削除
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </main>
      {forever ? (
        <Confirm
          title="完全に削除しますか？"
          body={`「${forever.fileName}」を完全に削除します。元に戻せません。Awai Drive のファイルは残ります。`}
          confirmLabel="完全に削除"
          destructive
          onConfirm={() => remove.run({ objectToDeleteParameter: forever.photoId }, "完全に削除しました")}
          onClose={() => setForever(null)}
        />
      ) : null}
    </>
  );
}
