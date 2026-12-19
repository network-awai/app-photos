// Shashin (Google Photos counterpart): photos by day, albums, people,
// favourites, trash, a photo viewer with edits, and sharing with consent.
import { useOsdkClient, useObservableClient } from "@osdk/react";
import { useEffect, useState } from "react";
import type { RootProps } from "./osdk/startApp";
import { loadSample } from "./osdk/sample";
import { AlbumScreen, AlbumsScreen, LibraryScreen, PeopleScreen, PersonScreen } from "./screens/collections";
import { DriveFileScreen, PhotoScreen } from "./screens/photo";
import { PhotosScreen, type Nav } from "./screens/photos";
import { PhotoScreen as PhotoLibraryScreen } from "./PhotoScreen";
import { BottomNav, useApp, type Tab } from "./ui/kit";
import { useStack } from "./ui/useStack";

type TabKey = "photos" | "albums" | "people" | "library";
const TABS: readonly Tab<TabKey>[] = [
  { key: "photos", label: "写真", icon: "▦" },
  { key: "albums", label: "アルバム", icon: "▤" },
  { key: "people", label: "人物", icon: "☺" },
  { key: "library", label: "ライブラリ", icon: "♡" },
];

export const SHASHIN_REASONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/Remove the photo from its albums first/, "先にアルバムからこの写真を外してください。"],
  [/Remove the photo's face tags first/, "先に人物のタグを外してください。"],
  [/Stop sharing the (photo|album) first/, "先に共有をやめてください。"],
  [/Album still has photos/, "先にアルバムの写真をすべて外してください。"],
  [/already in the album/, "この写真はすでにアルバムにあります。"],
  [/already tagged/, "その人はすでにタグ付けされています。"],
  [/already linked to that contact/, "その連絡先はほかの人物とつながっています。"],
  [/cover photo must be in the album/, "表紙にできるのはアルバムの写真だけです。"],
];

export function App({ engine, initialOpen }: RootProps) {
  const [tab, setTab] = useState<TabKey>("photos");
  const stack = useStack<Nav>(
    initialOpen?.objectType === "Photo"
      ? [{ kind: "photo", photoId: initialOpen.primaryKey }]
      : initialOpen?.objectType === "Album"
        ? [{ kind: "album", albumId: initialOpen.primaryKey }]
        : initialOpen?.objectType === "FaceGroup"
          ? [{ kind: "person", faceGroupId: initialOpen.primaryKey }]
          : initialOpen?.objectType === "File"
            ? [{ kind: "drive-file", hozonFileId: initialOpen.primaryKey }]
            : [],
  );
  const [empty, setEmpty] = useState(engine.isEmpty());
  const client = useOsdkClient();
  const observable = useObservableClient();
  const { notify } = useApp();
  useEffect(() => {
    if (engine.status.loadError) notify("保存データを読み込めませんでした。データは消さずに残しています。", "error");
  }, [engine, notify]);
  const sample = async () => {
    await loadSample(client);
    await observable.invalidateAll?.();
    setEmpty(engine.isEmpty());
    notify("サンプルを入れました");
  };
  const top = stack.top;
  let screen;
  if (top?.kind === "photo") screen = <PhotoScreen key={top.photoId} photoId={top.photoId} albumId={top.albumId} onBack={stack.pop} />;
  else if (top?.kind === "album") screen = <AlbumScreen key={top.albumId} albumId={top.albumId} go={stack.push} onBack={stack.pop} />;
  else if (top?.kind === "drive-file") screen = <DriveFileScreen key={top.hozonFileId} hozonFileId={top.hozonFileId} onBack={stack.pop} />;
  else if (top?.kind === "person") screen = <PersonScreen key={top.faceGroupId} faceGroupId={top.faceGroupId} go={stack.push} onBack={stack.pop} />;
  else if (tab === "albums") screen = <AlbumsScreen go={stack.push} />;
  else if (tab === "people") screen = <PeopleScreen go={stack.push} />;
  else if (tab === "library") screen = <LibraryScreen go={stack.push} onLoadSample={sample} empty={empty} />;
  else screen = new URLSearchParams(window.location.search).get("react") === "1" ? <PhotoLibraryScreen /> : <PhotosScreen go={stack.push} />;
  return (
    <div className="app">
      {screen}
      <BottomNav
        label="写真"
        tabs={TABS}
        current={tab}
        onSelect={(k) => {
          stack.reset();
          setTab(k);
        }}
      />
    </div>
  );
}
