import { element } from "./dom.js";
const copyButton = document.querySelector<HTMLButtonElement>("#copy-path");
if (copyButton) {
  const text = element<HTMLTextAreaElement>(".journey textarea");
  const status = element("#copy-status");
  copyButton.hidden = false;
  copyButton.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text.value);
      text.hidden = true;
      status.textContent = copyButton.dataset.done ?? "";
      window.trackVibe?.("master_path_copy");
    } catch {
      status.textContent = copyButton.dataset.manual ?? "";
      text.hidden = false;
      text.select();
    }
  };
  element(".exports a").onclick = () => window.trackVibe?.("master_biography_download");
}
