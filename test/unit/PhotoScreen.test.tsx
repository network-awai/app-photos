import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { createShareBroker, SHARE_SELECTOR, PhotoScreen, STATE_COPY, type ScreenState } from "../../src/PhotoScreen.js";
import { displayedDimensions } from "../../src/photoOrientation.js";

const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

afterEach(cleanup);

describe("PhotoScreen", () => {
  it.each(states)("renders %s distinctly", (state) => {
    render(<PhotoScreen forcedState={state} />);
    expect(screen.getByRole("heading", { name: STATE_COPY[state].title })).toBeInTheDocument();
    expect(screen.getByText(state)).toBeInTheDocument();
  });

  it("does not show zero for an unconfirmed state", () => {
    render(<PhotoScreen forcedState="unknown" />);
    expect(screen.queryByText(/0 件|0件/)).not.toBeInTheDocument();
  });

  it("keeps orientation dimensions faithful to EXIF rotation", () => {
    expect(displayedDimensions({ width: 4000, height: 3000, orientation: 6 })).toEqual([3000, 4000]);
    expect(displayedDimensions({ width: 4000, height: 3000, orientation: 1 })).toEqual([4000, 3000]);
  });

  it("declares sharing through the canonical kotoba-client-runtime broker", () => {
    expect(typeof createShareBroker).toBe("function");
    expect(SHARE_SELECTOR).toMatchObject({ capability: "awai.shashin.share", operation: "share-photo" });
  });

  it("renders retry for error and invokes the action", async () => {
    let retried = false;
    render(<PhotoScreen forcedState="error" onStateAction={() => { retried = true; }} />);
    await userEvent.setup().click(screen.getByRole("button", { name: "再読み込み" }));
    await waitFor(() => expect(retried).toBe(true));
  });
});
