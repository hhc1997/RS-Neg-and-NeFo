const copyButton = document.querySelector("[data-copy-bib]");
const bibtex = document.getElementById("bibtex");

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

if (copyButton && bibtex) {
  copyButton.addEventListener("click", async () => {
    const text = bibtex.textContent.trim();

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }

      const original = copyButton.innerHTML;
      copyButton.textContent = "Copied";
      window.setTimeout(() => {
        copyButton.innerHTML = original;
      }, 1500);
    } catch (error) {
      fallbackCopy(text);
      copyButton.textContent = "Copied";
    }
  });
}
