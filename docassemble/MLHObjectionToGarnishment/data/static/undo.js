(function () {
  "use strict";

  $(document).on("daPageLoad.undoBtn", function () {
    const slot = document.getElementById("undo-btn-slot");
    if (!slot) return;

    const button = document.querySelector(".daquestionbackbutton");
    if (!button) return;

    if (!button.classList.contains("undo-btn")) {
      // Font Awesome icon/svg
      const caret = button.querySelector("i, svg");
      if (caret) caret.remove();

      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("aria-hidden", "true");
      icon.setAttribute("focusable", "false");
      icon.classList.add("undo-btn-icon");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M9 4 3 10l6 6M3 10h11a5 5 0 0 1 0 10h-3");
      icon.appendChild(path);
      button.prepend(icon);
      button.classList.add("undo-btn");
    }

    slot.appendChild(button);
  });
})();



// TEMP SWITCHER BUTTONS
(function () {
  "use strict";

  const styleKey = "mlh-garnishment-undo-style";
  const iconKey = "mlh-garnishment-undo-icon";
  const styles = [
    ["a", "A - Underlined link"],
    ["b", "B - Filled button"],
    ["c", "C - Compact link"],
    ["d", "D - Teal filled button"],
    ["e", "E - Light gray filled button"],
  ];
  const icons = [["original", "SVG undo"], ["fontawesome", "Font Awesome undo"]];
  if (!["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)) return;

  let selectedStyle = "a";
  let selectedIcon = "original";
  try {
    const savedStyle = window.localStorage.getItem(styleKey);
    const savedIcon = window.localStorage.getItem(iconKey);
    if (styles.some(([value]) => value === savedStyle)) selectedStyle = savedStyle;
    if (icons.some(([value]) => value === savedIcon)) selectedIcon = savedIcon;
  } catch (_) {
    // The switcher still works if browser storage is unavailable.
  }

  function applyPreview() {
    const slot = document.getElementById("undo-btn-slot");
    const button = slot?.querySelector(".undo-btn");
    if (slot) {
      slot.dataset.undoStyle = selectedStyle;
      slot.dataset.undoIcon = selectedIcon;
    }
    if (selectedIcon === "fontawesome" && button && !button.querySelector(".undo-btn-fa")) {
      const icon = document.createElement("span");
      icon.className = "undo-btn-fa";
      icon.setAttribute("aria-hidden", "true");
      const glyph = document.createElement("i");
      glyph.className = "fa-solid fa-arrow-rotate-left";
      icon.append(glyph);
      button.prepend(icon);
    }
    const question = document.getElementById("daquestion");
    if (question) question.classList.toggle("undo-btn-compact", selectedStyle === "c" && !!button);
  }

  function addSelector(panel, id, labelText, options, selected, key, onChange) {
    const field = document.createElement("div");
    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;
    const select = document.createElement("select");
    select.id = id;
    options.forEach(([value, text]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = text;
      select.appendChild(option);
    });
    select.value = selected;
    select.addEventListener("change", function () {
      onChange(select.value);
      try { window.localStorage.setItem(key, select.value); } catch (_) { /* Optional persistence. */ }
      applyPreview();
    });
    field.append(label, select);
    panel.append(field);
  }

  function addSwitcher() {
    if (document.getElementById("undo-btn-preview")) return;
    const panel = document.createElement("aside");
    panel.id = "undo-btn-preview";
    panel.setAttribute("aria-label", "Undo comparison");
    addSelector(panel, "undo-btn-style", "Compare Undo styles", styles, selectedStyle, styleKey, value => { selectedStyle = value; });
    addSelector(panel, "undo-btn-icon-choice", "Undo icon", icons, selectedIcon, iconKey, value => { selectedIcon = value; });
    document.body.appendChild(panel);
    document.body.classList.add("undo-btn-preview-active");
  }

  $(document).on("daPageLoad.undoBtnComparison", function () {
    addSwitcher();
    applyPreview();
  });
})();
