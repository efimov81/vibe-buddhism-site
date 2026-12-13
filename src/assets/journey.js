const copyButton = document.querySelector("#copy-path");
if (copyButton) {
  const text = document.querySelector(".journey textarea");
  const status = document.querySelector("#copy-status");
  copyButton.hidden = false;
  copyButton.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text.value);
      text.hidden = true;
      status.textContent = copyButton.dataset.done;
      window.trackVibe?.("master_path_copy");
    } catch {
      status.textContent = copyButton.dataset.manual;
      text.hidden = false;
      text.select();
    }
  };
  document.querySelector(".exports a").onclick = () =>
    window.trackVibe?.("master_biography_download");
}
