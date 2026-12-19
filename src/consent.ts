// Shashin's share hand-off behind the canonical kotoba-client-runtime broker.
// The broker owns the consent dialog and per-operation approval; this module
// only declares the operation and supplies its browser-action handler.
import {
  createClientConsentHost,
  createClientOperationBroker,
  type ClientOperationBroker,
} from "../vendor/awai-ui/kotoba-client-runtime.js";

export const SHARE_SELECTOR = Object.freeze({
  capability: "awai.shashin.share",
  service: "user-selected-recipient",
  operation: "share-photo",
});

export function shareOperation() {
  return Object.freeze({
    ...SHARE_SELECTOR,
    consent: "each-operation",
    "data-categories": Object.freeze(["photo-metadata", "photo-recipient"]),
    endpoint: Object.freeze({ "browser-action": "share", recipient: "user-selected-app" }),
    disclosure: Object.freeze({
      recipient: "利用者がこの端末で選ぶ相手",
      country: "JP",
      data: Object.freeze(["写真の共有先", "写真の識別子"]),
      "special-care": false,
      purpose: "選んだ相手と写真を共有する",
      frequency: "one-time",
    }),
  });
}

export function createShareBroker(onApprove: (payload: Record<string, unknown>) => Promise<unknown>): ClientOperationBroker {
  const operation = shareOperation();
  const descriptor = Object.freeze({
    schema: "kotoba.app.client-runtime.v1",
    target: "browser",
    profile: "restricted-wasm-v1",
    entry: "index.html",
    "local-state": { adapter: "memory", schema: "awai.shashin.consent.v1", version: 1 },
    workers: [],
    operations: [operation],
  });
  return createClientOperationBroker({
    runtime: descriptor,
    requestedCapabilities: [SHARE_SELECTOR.capability],
    approvedOperations: descriptor.operations,
    hostSupportedOperations: [[SHARE_SELECTOR.capability, SHARE_SELECTOR.service, SHARE_SELECTOR.operation]],
    consentHost: createClientConsentHost(),
    browserAdapters: {
      [SHARE_SELECTOR.service]: {
        [SHARE_SELECTOR.operation]: async ({ payload }: { payload: Record<string, unknown> }) => onApprove(payload),
      },
    },
  });
}

export async function shareThroughCanonicalConsent(payload: Record<string, unknown>, onApprove: (payload: Record<string, unknown>) => Promise<unknown>) {
  return createShareBroker(onApprove).invoke(SHARE_SELECTOR, payload);
}
