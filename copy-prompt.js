for (const prompt of document.querySelectorAll(".prompts pre")) {
  const toolbar = document.createElement("div");
  toolbar.className = "copy";
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Copy prompt";
  const message = document.createElement("span");
  message.setAttribute("role", "status");
  toolbar.append(button, message);
  prompt.before(toolbar);

  button.addEventListener("click", async () => {
    message.textContent = "";
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      message.textContent = "Copied";
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(prompt);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      message.textContent = "Use your device’s Copy command.";
    }
  });
  prompt.parentElement.addEventListener("toggle", () => {
    message.textContent = "";
  });
}
