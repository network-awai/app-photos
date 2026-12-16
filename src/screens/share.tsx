// Share a photo or an album: choose who, then the KOTOBA-164 consent step.
// Photos always carry personal data, so the ontology rule asks for the
// owner's own consent (an agent cannot agree on the owner's behalf).
import { useState } from "react";
import { Button, ConsentStep, Dialog, Field, consentFor, type ConsentReceipt } from "../ui/kit";

export function ShareDialog({
  actionApiName,
  what,
  onShare,
  onClose,
}: {
  actionApiName: "share-photo" | "share-album";
  what: string;
  onShare: (params: Record<string, unknown>) => Promise<boolean>;
  onClose: () => void;
}) {
  const [kind, setKind] = useState<"person" | "link">("person");
  const [personId, setPersonId] = useState("");
  const [step, setStep] = useState<"who" | "consent">("who");
  const decision = consentFor(actionApiName, kind);
  const ready = kind === "link" || /^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$/.test(personId.trim());
  if (step === "consent" && decision) {
    return (
      <ConsentStep
        decision={decision}
        what={kind === "link" ? `${what}をリンクで共有します。` : `${what}を連絡先 ${personId.trim()} と共有します。`}
        onAgree={(receipt: ConsentReceipt) => onShare({ granteeKind: kind, ...(kind === "person" ? { granteePersonId: personId.trim() } : {}), ...receipt })}
        onClose={onClose}
      />
    );
  }
  return (
    <Dialog
      title="共有"
      onClose={onClose}
      footer={
        <>
          <Button kind="text" onClick={onClose}>キャンセル</Button>
          <Button kind="primary" disabled={!ready} onClick={() => setStep("consent")}>次へ</Button>
        </>
      }
    >
      <fieldset className="choice">
        <legend>共有する相手</legend>
        <label>
          <input type="radio" name="share-kind" checked={kind === "person"} onChange={() => setKind("person")} />
          <span>連絡先の人</span>
        </label>
        <label>
          <input type="radio" name="share-kind" checked={kind === "link"} onChange={() => setKind("link")} />
          <span>リンクを知っている人</span>
        </label>
      </fieldset>
      {kind === "person" ? (
        <Field label="連絡先の ID" hint="「連絡先」アプリで相手を開くと ID が表示されます。">
          {(id) => <input id={id} value={personId} maxLength={120} autoCapitalize="none" onChange={(e) => setPersonId(e.target.value)} />}
        </Field>
      ) : null}
    </Dialog>
  );
}
