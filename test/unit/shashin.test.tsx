import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ACTION_BINDINGS } from "../../osdk/constants.mts";
import { QUERIES } from "../../osdk/domain.mts";
import { App, SHASHIN_REASONS } from "../../src/App";
import { renderApp, usedApiNames, type Harness } from "./harness";

const reached = { actions: new Set<string>(), queries: new Set<string>() };
const track = (h: Harness) => () => {
  const u = usedApiNames(h.engine);
  u.actions.forEach((a) => reached.actions.add(a));
  u.queries.forEach((q) => reached.queries.add(q));
};
async function start(options = {}) {
  const h = await renderApp(App, { reasons: SHASHIN_REASONS, ...options });
  return { h, user: userEvent.setup(), done: track(h) };
}
const dialog = () => screen.getByRole("dialog");
const closed = () => waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

describe("写真", () => {
  it("groups photos by day and filters a period", async () => {
    const { user, done } = await start();
    expect(await screen.findByRole("heading", { name: /2026年12月1日/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /2026年7月1日/ })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "期間を指定" }));
    await user.type(screen.getByLabelText("開始日"), "2026-08-01");
    await user.type(screen.getByLabelText("終了日"), "2026-11-30");
    await waitFor(() => expect(screen.queryByRole("heading", { name: /2026年7月1日/ })).not.toBeInTheDocument());
    expect(screen.getByRole("heading", { name: /2026年8月15日/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /2026年11月21日/ })).toBeInTheDocument();
    done();
  });

  it("adds a photo from Awai Drive", async () => {
    const { user, done } = await start();
    await user.click(await screen.findByRole("button", { name: "写真を追加" }));
    await user.type(within(dialog()).getByLabelText("Awai Drive のファイル ID"), "fil-photo");
    await user.type(within(dialog()).getByLabelText("ファイル名"), "Holiday.jpg");
    await user.click(within(dialog()).getByRole("button", { name: "追加" }));
    expect(await screen.findByRole("button", { name: /Holiday\.jpg/ })).toBeInTheDocument();
    done();
  });
});

describe("写真を開く", () => {
  it("favourites, rotates, filters, reverts, reads and fixes the date, opens in Awai Drive", async () => {
    const { h, user, done } = await start({ initialOpen: { objectType: "Photo", primaryKey: "pho-beach" } });
    await user.click(await screen.findByRole("button", { name: "お気に入りに追加" }));
    expect(await screen.findByRole("button", { name: "お気に入りから外す" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "お気に入りから外す" }));
    await screen.findByRole("button", { name: "お気に入りに追加" });
    await user.click(screen.getByRole("button", { name: "右に回転" }));
    expect(await screen.findByRole("button", { name: /回転 90 度/ })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "フィルター" }));
    await user.click(within(dialog()).getByRole("button", { name: "モノクロ" }));
    expect(await screen.findByText("フィルター（モノクロ）")).toBeInTheDocument();
    const orient = screen.getByText("回転 90 度").closest("li")!;
    await user.click(within(orient).getByRole("button", { name: "元に戻す" }));
    expect(await screen.findByRole("button", { name: /回転 0 度/ })).toBeInTheDocument();
    expect(screen.getByText("カメラの記録")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "日付が不確かと記録" }));
    expect(await screen.findByText("推定（不確か）")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "日付を修正" }));
    await user.click(within(dialog()).getByRole("button", { name: "保存" }));
    expect(await screen.findByText("手で修正")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Awai Drive で開く" }));
    expect(h.opened).toEqual([{ app: "hozon", ref: { objectType: "File", primaryKey: "file-pho-beach" } }]);
    done();
  });

  it("reads metadata for a photo that has none", async () => {
    const { user, done } = await start({ initialOpen: { objectType: "Photo", primaryKey: "pho-mountain" } });
    await user.click(await screen.findByRole("button", { name: "撮影情報を読み取る" }));
    expect(await screen.findByText("ファイルの更新日時")).toBeInTheDocument();
    done();
  });

  it("shares with a contact only after the owner's consent, then stops sharing", async () => {
    const { user, done } = await start({ initialOpen: { objectType: "Photo", primaryKey: "pho-beach" } });
    await user.click(await screen.findByRole("button", { name: "共有" }));
    await user.type(within(dialog()).getByLabelText("連絡先の ID"), "person-synthetic-b");
    await user.click(within(dialog()).getByRole("button", { name: "次へ" }));
    expect(within(dialog()).getByRole("heading", { name: "送る前の確認" })).toBeInTheDocument();
    expect(within(dialog()).getByText("個人に関わる情報が含まれます")).toBeInTheDocument();
    const agree = within(dialog()).getByRole("button", { name: "同意して共有する" });
    expect(agree).toBeDisabled();
    await user.click(within(dialog()).getByLabelText(/持ち主として内容を確認/));
    await user.click(agree);
    await closed();
    const shared = await screen.findByRole("heading", { name: "共有中" });
    expect(within(shared.parentElement!).getByText("連絡先 person-synthetic-b")).toBeInTheDocument();
    await user.click(within(shared.parentElement!).getByRole("button", { name: "共有をやめる" }));
    await waitFor(() => expect(screen.queryByRole("heading", { name: "共有中" })).not.toBeInTheDocument());
    done();
  });

  it("tags and untags a person, adds to an album, and trashes", async () => {
    const { user, done } = await start({ initialOpen: { objectType: "Photo", primaryKey: "pho-mountain" } });
    await user.click(await screen.findByRole("button", { name: "人物をタグ付け" }));
    await user.click(within(dialog()).getByRole("button", { name: "Person B" }));
    await closed();
    const row = (await screen.findByText("Person B")).closest("li")!;
    await user.click(within(row).getByRole("button", { name: "タグを外す" }));
    expect(await screen.findByText("タグ付けされた人はいません。")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "アルバムに追加" }));
    await user.click(await within(dialog()).findByRole("button", { name: "Summer" }));
    expect(await screen.findByText("この写真はすでにアルバムにあります。")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    await user.click(screen.getByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(within(dialog()).getByRole("button", { name: "ゴミ箱へ移動" }));
    await screen.findByText("ゴミ箱へ移動しました");
    done();
  });
});

describe("アルバム", () => {
  it("creates an album, adds a photo, sets the cover, shares, removes and deletes", async () => {
    const { user, done } = await start();
    await user.click(await screen.findByRole("link", { name: /アルバム/ }));
    await user.click(await screen.findByRole("button", { name: "アルバムを作成" }));
    await user.type(within(dialog()).getByLabelText("アルバム名"), "冬休み");
    await user.click(within(dialog()).getByRole("button", { name: "作成" }));
    await closed();
    await user.click(screen.getByRole("link", { name: /写真/ }));
    await user.click(await screen.findByRole("button", { name: /pho-clip\.mp4/ }));
    await user.click(await screen.findByRole("button", { name: "アルバムに追加" }));
    await user.click(await within(dialog()).findByRole("button", { name: "冬休み" }));
    await closed();
    await user.click(screen.getByRole("link", { name: /アルバム/ }));
    await user.click(await screen.findByRole("button", { name: /冬休み.*枚/ }));
    await user.click(await screen.findByRole("button", { name: /pho-clip\.mp4/ }));
    await user.click(await screen.findByRole("button", { name: "表紙にする" }));
    await screen.findByText("アルバムの表紙にしました");
    await user.click(screen.getByRole("button", { name: "アルバムから外す" }));
    expect(await screen.findByText(/このアルバムに写真はありません/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "名前を変更" }));
    const input = within(dialog()).getByLabelText("アルバム名");
    await user.clear(input);
    await user.type(input, "冬休み2026");
    await user.click(within(dialog()).getByRole("button", { name: "保存" }));
    expect(await screen.findByRole("heading", { name: "冬休み2026" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "アルバムを共有" }));
    await user.click(within(dialog()).getByLabelText("リンクを知っている人"));
    await user.click(within(dialog()).getByRole("button", { name: "次へ" }));
    expect(within(dialog()).getByText("リンクを知っている人なら誰でも見られます")).toBeInTheDocument();
    await user.click(within(dialog()).getByLabelText(/持ち主として内容を確認/));
    await user.click(within(dialog()).getByRole("button", { name: "同意して共有する" }));
    await closed();
    await user.click(screen.getByRole("button", { name: "アルバムを削除" }));
    await user.click(within(dialog()).getByRole("button", { name: "削除" }));
    expect(await screen.findByText("先に共有をやめてください。")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    await user.click(screen.getByRole("button", { name: "共有をやめる" }));
    await waitFor(() => expect(screen.queryByRole("button", { name: "共有をやめる" })).not.toBeInTheDocument());
    await user.click(screen.getByRole("button", { name: "アルバムを削除" }));
    await user.click(within(dialog()).getByRole("button", { name: "削除" }));
    expect(await screen.findByText("アルバムを削除しました")).toBeInTheDocument();
    done();
  });
});

describe("人物", () => {
  it("adds a person, links a contact, opens it in renrakusaki, shows the contact's photos and hides", async () => {
    const { h, user, done } = await start();
    await user.click(await screen.findByRole("link", { name: /人物/ }));
    await user.click(await screen.findByRole("button", { name: "人物を追加" }));
    await user.type(within(dialog()).getByLabelText("名前"), "Person C");
    await user.click(within(dialog()).getByRole("button", { name: "追加" }));
    await closed();
    await user.click(await screen.findByRole("button", { name: /Person A/ }));
    expect(await screen.findAllByRole("button", { name: /pho-/ })).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: "連絡先で開く" }));
    expect(h.opened).toEqual([{ app: "renrakusaki", ref: { objectType: "Person", primaryKey: "person-synthetic-a" } }]);
    await user.click(screen.getByRole("button", { name: "連絡先の写真すべて" }));
    expect(await screen.findAllByRole("button", { name: /pho-/ })).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: "非表示にする" }));
    expect(await screen.findByRole("button", { name: "表示する" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "戻る" }));
    await user.click(await screen.findByRole("button", { name: /Person B/ }));
    await user.click(await screen.findByRole("button", { name: "連絡先とつなぐ" }));
    await user.type(within(dialog()).getByLabelText("連絡先の ID"), "person-synthetic-a");
    await user.click(within(dialog()).getByRole("button", { name: "つなぐ" }));
    expect(await screen.findByText("その連絡先はほかの人物とつながっています。")).toBeInTheDocument();
    done();
  });
});

describe("ライブラリ", () => {
  it("lists favourites, restores and deletes from the trash", async () => {
    const { user, done } = await start({ initialOpen: { objectType: "Photo", primaryKey: "pho-clip" } });
    await user.click(await screen.findByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(within(dialog()).getByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(await screen.findByRole("link", { name: /ライブラリ/ }));
    expect(await screen.findAllByRole("button", { name: /pho-(mountain|party)/ })).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: "ゴミ箱" }));
    const row = (await screen.findByText("pho-clip.mp4")).closest("li")!;
    await user.click(within(row).getByRole("button", { name: "元に戻す" }));
    expect(await screen.findByText("ゴミ箱は空です。")).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: /写真/ }));
    await user.click(await screen.findByRole("button", { name: /pho-clip\.mp4/ }));
    await user.click(await screen.findByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(within(dialog()).getByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(await screen.findByRole("link", { name: /ライブラリ/ }));
    await user.click(await screen.findByRole("button", { name: "ゴミ箱" }));
    const again = (await screen.findByText("pho-clip.mp4")).closest("li")!;
    await user.click(within(again).getByRole("button", { name: "完全に削除" }));
    await user.click(within(dialog()).getByRole("button", { name: "完全に削除" }));
    expect(await screen.findByText("ゴミ箱は空です。")).toBeInTheDocument();
    done();
  });

  it("lists active shares and loads the sample on an empty device", async () => {
    const { user, done } = await start({ sample: false });
    await user.click(await screen.findByRole("link", { name: /ライブラリ/ }));
    await user.click(await screen.findByRole("button", { name: "サンプルを入れる" }));
    await user.click(screen.getByRole("button", { name: "共有中" }));
    expect(await screen.findByText("共有しているものはありません。")).toBeInTheDocument();
    done();
  });
});

describe("Awai Drive から開く", () => {
  it("opens the photo made from a Drive file", async () => {
    const first = await start({ initialOpen: { objectType: "File", primaryKey: "file-pho-beach" } });
    expect(await screen.findByRole("button", { name: "お気に入りに追加" })).toBeInTheDocument();
    expect(screen.getByText("pho-beach.jpg")).toBeInTheDocument();
    first.done();
  });
  it("explains when the Drive file is not a photo yet", async () => {
    const { done } = await start({ initialOpen: { objectType: "File", primaryKey: "file-unknown" } });
    expect(await screen.findByText(/まだ写真に追加されていません/)).toBeInTheDocument();
    done();
  });
});

describe("coverage", () => {
  it("reaches every ontology action and Function from a screen", () => {
    expect([...reached.queries].sort()).toEqual(QUERIES.map((q) => q.apiName).sort());
    expect([...reached.actions].sort()).toEqual(Object.keys(ACTION_BINDINGS).sort());
  });
});
