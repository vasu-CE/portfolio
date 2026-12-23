import { useState } from "react";
import { EMAIL } from "../content.js";

export default function CopyEmail() {
  const [status, setStatus] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("Address copied");
    } catch {
      setStatus("Copying is blocked here. Select the address above instead.");
    }
  };
  return (
    <>
      <button type="button" className="button button-ghost" onClick={copy}>
        Copy address
      </button>
      <span className="copy-status" role="status">{status}</span>
    </>
  );
}
