/**
 * The Tamil Converter by Nexus Path Studios
 * Adobe Photoshop UXP Integration Logic
 */

let psApp = null;
let psCore = null;

try {
  const ps = window.require ? window.require("photoshop") : null;
  if (ps) {
    psApp = ps.app;
    psCore = ps.core;
  }
} catch (e) {
  console.log("Running outside Photoshop UXP environment (Web preview mode)");
}

document.addEventListener("DOMContentLoaded", () => {
  const inputBox = document.getElementById("inputBox");
  const outputBox = document.getElementById("outputBox");
  const txtTamilUnicode = document.getElementById("txtTamilUnicode");
  const fontNameInput = document.getElementById("fontNameInput");

  const tabTanglish = document.getElementById("tabTanglish");
  const tabUniToSen = document.getElementById("tabUniToSen");
  const tabSenToUni = document.getElementById("tabSenToUni");
  const uxpTamilUniCard = document.getElementById("uxpTamilUniCard");

  const inputLabel = document.getElementById("inputLabel");
  const outputLabel = document.getElementById("outputLabel");
  const inputCount = document.getElementById("inputCount");
  const uniCount = document.getElementById("uniCount");
  const outputCount = document.getElementById("outputCount");

  const btnCopy = document.getElementById("btnCopy");
  const btnCopyUnicode = document.getElementById("btnCopyUnicode");
  const btnClear = document.getElementById("btnClear");
  const btnPaste = document.getElementById("btnPaste");

  const btnApplyLayer = document.getElementById("btnApplyLayer");
  const btnApplyUniLayer = document.getElementById("btnApplyUniLayer");
  const btnApplyUnicodeMain = document.getElementById("btnApplyUnicodeMain");
  const btnConvertActiveLayer = document.getElementById("btnConvertActiveLayer");
  const btnConvertAllLayers = document.getElementById("btnConvertAllLayers");

  // Right-Click Context Menu Elements
  const ctxMenu = document.getElementById("ctxMenu");
  const ctxSugTitle = document.getElementById("ctxSugTitle");
  const ctxSugList = document.getElementById("ctxSugList");
  const ctxSugDivider = document.getElementById("ctxSugDivider");
  const ctxCut = document.getElementById("ctxCut");
  const ctxCopy = document.getElementById("ctxCopy");
  const ctxPaste = document.getElementById("ctxPaste");
  const ctxSelectAll = document.getElementById("ctxSelectAll");

  const toast = document.getElementById("statusToast");
  const toastMsg = document.getElementById("toastMsg");

  // State: 'tanglish' | 'uni2sen' | 'sen2uni'
  let currentMode = "tanglish";

  function showToast(message, type = "info", duration = 2500) {
    if (!toast) return;
    toastMsg.textContent = message;
    toast.style.display = "flex";
    toast.style.borderColor = type === "error" ? "#ef4444" : (type === "success" ? "#34d399" : "#363232");
    setTimeout(() => {
      toast.style.display = "none";
    }, duration);
  }

  function updateCounts() {
    if (inputCount) inputCount.textContent = `${inputBox.value.length} chars`;
    if (uniCount && txtTamilUnicode) uniCount.textContent = `${txtTamilUnicode.value.length} chars`;
    if (outputCount) outputCount.textContent = `${outputBox.value.length} chars`;
  }

  function setMode(mode) {
    currentMode = mode;
    saveSessionMode(mode);
    tabTanglish.classList.remove("active");
    tabUniToSen.classList.remove("active");
    tabSenToUni.classList.remove("active");

    if (mode === "tanglish") {
      tabTanglish.classList.add("active");
      if (uxpTamilUniCard) uxpTamilUniCard.style.display = "flex";
      inputLabel.textContent = "Thanglish Input";
      outputLabel.textContent = "Sentamil (SR Font) Output";
      inputBox.placeholder = "Type in English (e.g. 'vanakkam nanba, thamizh vaazhga')...";
      if (fontNameInput && !fontNameInput.value.trim()) {
        fontNameInput.value = "SR-Tamil001";
        saveSessionFont();
      }
    } else if (mode === "uni2sen") {
      tabUniToSen.classList.add("active");
      if (uxpTamilUniCard) uxpTamilUniCard.style.display = "none";
      closeContextMenu();
      inputLabel.textContent = "Tamil Unicode Input";
      outputLabel.textContent = "Sentamil (SR Font) Output";
      inputBox.placeholder = "Paste or type Tamil Unicode text here...";
      if (fontNameInput && !fontNameInput.value.trim()) {
        fontNameInput.value = "SR-Tamil001";
        saveSessionFont();
      }
    } else {
      tabSenToUni.classList.add("active");
      if (uxpTamilUniCard) uxpTamilUniCard.style.display = "none";
      closeContextMenu();
      inputLabel.textContent = "Sentamil (SR Font) Input";
      outputLabel.textContent = "Tamil Unicode Output";
      inputBox.placeholder = "Paste Sentamil (SR) text here...";
      if (fontNameInput && !fontNameInput.value.trim()) {
        fontNameInput.value = "Nirmala UI";
        saveSessionFont();
      }
    }

    doConversion();
  }

  tabTanglish.addEventListener("click", () => setMode("tanglish"));
  tabUniToSen.addEventListener("click", () => setMode("uni2sen"));
  tabSenToUni.addEventListener("click", () => setMode("sen2uni"));



  /* ========================================================
     RIGHT-CLICK WORD SUGGESTIONS & EDIT CONTEXT MENU
     ======================================================== */
  let ctxActiveWordInfo = null;

  function closeContextMenu() {
    if (ctxMenu) ctxMenu.style.display = "none";
  }

  function getWordUnderRightClick(textarea, clientX, clientY) {
    if (!textarea) return null;
    const text = textarea.value || "";

    // If user has highlighted text, prioritize selection
    if (textarea.selectionStart !== textarea.selectionEnd) {
      const sel = text.slice(textarea.selectionStart, textarea.selectionEnd).trim();
      if (sel && /^[a-zA-Z]+$/.test(sel)) {
        return { word: sel, start: textarea.selectionStart, end: textarea.selectionEnd };
      }
    }

    let pos = null;
    if (document.caretPositionFromPoint) {
      const cp = document.caretPositionFromPoint(clientX, clientY);
      if (cp && cp.offset !== undefined) pos = cp.offset;
    } else if (document.caretRangeFromPoint) {
      const cr = document.caretRangeFromPoint(clientX, clientY);
      if (cr && cr.startOffset !== undefined) pos = cr.startOffset;
    }

    if (pos === null || pos === undefined) pos = textarea.selectionStart;
    if (pos === null || pos === undefined) pos = text.length;

    let start = pos;
    while (start > 0 && /[a-zA-Z]/.test(text[start - 1])) {
      start--;
    }
    let end = pos;
    while (end < text.length && /[a-zA-Z]/.test(text[end])) {
      end++;
    }

    if (start === end && start > 0) {
      let p = start;
      while (p > 0 && !/[a-zA-Z]/.test(text[p - 1])) p--;
      const pEnd = p;
      while (p > 0 && /[a-zA-Z]/.test(text[p - 1])) p--;
      if (p < pEnd) { start = p; end = pEnd; }
    }

    const word = text.slice(start, end);
    if (!word || !word.trim()) return null;
    return { word, start, end };
  }

  if (inputBox) {
    inputBox.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      closeContextMenu();

      ctxActiveWordInfo = getWordUnderRightClick(inputBox, e.clientX, e.clientY);

      if (ctxSugList) ctxSugList.innerHTML = "";

      let hasSugs = false;
      if (ctxActiveWordInfo && ctxActiveWordInfo.word && currentMode === "tanglish") {
        const rawWord = ctxActiveWordInfo.word;
        if (ctxSugTitle) {
          ctxSugTitle.textContent = `Suggestions for "${rawWord}"`;
          ctxSugTitle.style.display = "block";
        }

        let sugs = [];
        if (window.SentamilConverter && window.SentamilConverter.getTanglishSuggestions) {
          sugs = window.SentamilConverter.getTanglishSuggestions(rawWord) || [];
        }

        if (sugs.length > 0) {
          hasSugs = true;
          for (const item of sugs) {
            const div = document.createElement("div");
            div.className = "ctx-sug-item";
            div.innerHTML = `
              <span class="ctx-sug-uni">${item.unicode}</span>
              <span class="ctx-sug-sr">${item.sr || ''}</span>
            `;

            div.addEventListener("click", (evt) => {
              evt.stopPropagation();
              replaceWordInTextarea(inputBox, ctxActiveWordInfo, item.unicode);
              closeContextMenu();
            });

            ctxSugList.appendChild(div);
          }
        } else {
          const empty = document.createElement("div");
          empty.className = "ctx-sug-empty";
          empty.textContent = `No alternate suggestions for "${rawWord}"`;
          ctxSugList.appendChild(empty);
          hasSugs = true;
        }
        // Fetch live Google candidates for the right-clicked word
        if (window.SentamilConverter && window.SentamilConverter.fetchGoogleWordSuggestions) {
          window.SentamilConverter.fetchGoogleWordSuggestions(rawWord).then((cands) => {
            if (!cands || cands.length === 0) return;
            const emptyEl = ctxSugList.querySelector(".ctx-sug-empty");
            if (emptyEl) ctxSugList.removeChild(emptyEl);
            for (const cWord of cands) {
              if (sugs.some((s) => s.unicode === cWord)) continue;
              const gSr = window.SentamilConverter.unicodeToSentamil(cWord, "ansi");
              const gDiv = document.createElement("div");
              gDiv.className = "ctx-sug-item";
              gDiv.innerHTML = `
                <span class="ctx-sug-uni">${cWord}</span>
                <span class="ctx-sug-sr">${gSr || ''}</span>
              `;
              gDiv.addEventListener("click", (evt) => {
                evt.stopPropagation();
                replaceWordInTextarea(inputBox, ctxActiveWordInfo, cWord);
                closeContextMenu();
              });
              ctxSugList.appendChild(gDiv);
            }
          }).catch(() => {});
        }
      } else {
        if (ctxSugTitle) ctxSugTitle.style.display = "none";
      }

      if (ctxSugDivider) {
        ctxSugDivider.style.display = hasSugs ? "block" : "none";
      }

      ctxMenu.style.display = "flex";
      const menuW = 210;
      const menuH = ctxMenu.offsetHeight || 190;
      let x = Math.min(e.clientX, window.innerWidth - menuW - 10);
      let y = Math.min(e.clientY, window.innerHeight - menuH - 10);
      if (x < 10) x = 10;
      if (y < 10) y = 10;

      ctxMenu.style.left = `${x}px`;
      ctxMenu.style.top = `${y}px`;
    });
  }

  function replaceWordInTextarea(textarea, wordInfo, replacement) {
    if (!textarea || !wordInfo) return;
    const text = textarea.value;
    const { start, end } = wordInfo;
    const before = text.slice(0, start);
    const after = text.slice(end);

    textarea.value = before + replacement + after;
    const newPos = start + replacement.length;
    textarea.selectionStart = newPos;
    textarea.selectionEnd = newPos;

    doConversion();
    saveSessionText();
    textarea.focus();
    showToast(`Applied: ${replacement}`);
  }

  if (ctxCut) {
    ctxCut.addEventListener("click", (e) => {
      e.stopPropagation();
      closeContextMenu();
      if (inputBox.selectionStart !== inputBox.selectionEnd) {
        const sel = inputBox.value.slice(inputBox.selectionStart, inputBox.selectionEnd);
        navigator.clipboard.writeText(sel).then(() => {
          const start = inputBox.selectionStart;
          inputBox.value = inputBox.value.slice(0, start) + inputBox.value.slice(inputBox.selectionEnd);
          inputBox.selectionStart = inputBox.selectionEnd = start;
          doConversion();
          saveSessionText();
        });
      }
    });
  }

  if (ctxCopy) {
    ctxCopy.addEventListener("click", (e) => {
      e.stopPropagation();
      closeContextMenu();
      const sel = (inputBox.selectionStart !== inputBox.selectionEnd)
        ? inputBox.value.slice(inputBox.selectionStart, inputBox.selectionEnd)
        : inputBox.value;
      if (sel) navigator.clipboard.writeText(sel);
    });
  }

  if (ctxPaste) {
    ctxPaste.addEventListener("click", (e) => {
      e.stopPropagation();
      closeContextMenu();
      navigator.clipboard.readText().then((text) => {
        if (text) {
          const start = inputBox.selectionStart || 0;
          const end = inputBox.selectionEnd || 0;
          inputBox.value = inputBox.value.slice(0, start) + text + inputBox.value.slice(end);
          inputBox.selectionStart = inputBox.selectionEnd = start + text.length;
          doConversion();
          saveSessionText();
        }
      });
    });
  }

  if (ctxSelectAll) {
    ctxSelectAll.addEventListener("click", (e) => {
      e.stopPropagation();
      closeContextMenu();
      inputBox.select();
    });
  }

  document.addEventListener("click", (e) => {
    if (ctxMenu && ctxMenu.style.display !== "none") {
      if (!ctxMenu.contains(e.target)) {
        closeContextMenu();
      }
    }
  });

  window.addEventListener("blur", closeContextMenu);
  window.addEventListener("resize", closeContextMenu);

  function doConversion() {
    const text = inputBox.value;
    const mode = "ansi"; // Single unified standard ANSI

    if (!text) {
      outputBox.value = "";
      if (txtTamilUnicode) txtTamilUnicode.value = "";
      updateCounts();
      return;
    }

    if (window.SentamilConverter) {
      if (currentMode === "tanglish") {
        const tamilUni = window.SentamilConverter.tanglishToTamil(text);
        if (txtTamilUnicode) txtTamilUnicode.value = tamilUni;
        outputBox.value = window.SentamilConverter.unicodeToSentamil(tamilUni, mode);
      } else if (currentMode === "uni2sen") {
        outputBox.value = window.SentamilConverter.unicodeToSentamil(text, mode);
      } else {
        outputBox.value = window.SentamilConverter.sentamilToUnicode(text, mode);
      }
    } else {
      outputBox.value = text;
    }
    updateCounts();
  }

  inputBox.addEventListener("input", () => {
    doConversion();
    saveSessionText();
  });

  // Clear
  btnClear.addEventListener("click", () => {
    inputBox.value = "";
    outputBox.value = "";
    if (txtTamilUnicode) txtTamilUnicode.value = "";
    updateCounts();
    clearSessionText();
    inputBox.focus();
    showToast("Cleared", "info", 1200);
  });

  // Paste
  btnPaste.addEventListener("click", async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        inputBox.value = text;
        doConversion();
        saveSessionText();
        showToast("Text pasted", "success");
      }
    } catch (err) {
      showToast("Clipboard access denied", "warning");
    }
  });

  // Copy SR
  btnCopy.addEventListener("click", async () => {
    if (!outputBox.value) {
      showToast("Nothing to copy", "warning");
      return;
    }
    try {
      await navigator.clipboard.writeText(outputBox.value);
      showToast("SR Font text copied!", "success");
    } catch (e) {
      outputBox.select();
      document.execCommand("copy");
      showToast("SR Font text copied!", "success");
    }
  });

  // Copy Unicode
  if (btnCopyUnicode) {
    btnCopyUnicode.addEventListener("click", async () => {
      if (!txtTamilUnicode || !txtTamilUnicode.value) {
        showToast("No Tamil Unicode to copy", "warning");
        return;
      }
      try {
        await navigator.clipboard.writeText(txtTamilUnicode.value);
        showToast("Tamil Unicode copied!", "success");
      } catch (e) {
        txtTamilUnicode.select();
        document.execCommand("copy");
        showToast("Tamil Unicode copied!", "success");
      }
    });
  }

  /* ========================================================
     PHOTOSHOP UXP DOCUMENT & LAYER ACTIONS
     ======================================================== */

  function checkPhotoshop() {
    if (!psApp || !psCore) {
      showToast("Photoshop APIs not detected", "warning");
      return false;
    }
    if (!psApp.activeDocument) {
      showToast("No active document open", "warning");
      return false;
    }
    return true;
  }

  // Helper: Apply text & font to selected text layers
  async function applyTextToSelectedLayers(textToApply, fontName, commandName) {
    if (!checkPhotoshop()) return;
    if (!textToApply) {
      showToast("No text to apply", "warning");
      return;
    }

    try {
      await psCore.executeAsModal(async () => {
        const doc = psApp.activeDocument;
        const textLayers = doc.activeLayers.filter((l) => l.kind === "text");
        if (textLayers.length === 0) {
          throw new Error("No text layer selected.");
        }
        for (const layer of textLayers) {
          try { layer.textItem.capitalization = "normal"; } catch (e) {}
          layer.textItem.contents = textToApply;
          if (fontName) {
            try { layer.textItem.font = fontName; } catch (fErr) {}
          }
        }
      }, { commandName: commandName || "Apply to Layer" });

      showToast("Applied to selected text layer!", "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  // Apply SR to Layer
  if (btnApplyLayer) {
    btnApplyLayer.addEventListener("click", () => {
      const font = fontNameInput ? fontNameInput.value.trim() : "SR-Tamil001";
      applyTextToSelectedLayers(outputBox.value, font, "Apply Sentamil Text");
    });
  }

  // Apply Unicode to Layer
  function handleApplyUnicode() {
    const text = (currentMode === "tanglish" && txtTamilUnicode ? txtTamilUnicode.value : (currentMode === "sen2uni" ? outputBox.value : inputBox.value));
    applyTextToSelectedLayers(text, "Nirmala UI", "Apply Tamil Unicode");
  }

  if (btnApplyUniLayer) btnApplyUniLayer.addEventListener("click", handleApplyUnicode);
  if (btnApplyUnicodeMain) btnApplyUnicodeMain.addEventListener("click", handleApplyUnicode);

  // Convert Active Text Layer In-Place
  if (btnConvertActiveLayer) {
    btnConvertActiveLayer.addEventListener("click", async () => {
      if (!checkPhotoshop()) return;
      const fontName = fontNameInput ? fontNameInput.value.trim() : "SR-Tamil001";

      try {
        let count = 0;
        await psCore.executeAsModal(async () => {
          const doc = psApp.activeDocument;
          const textLayers = doc.activeLayers.filter((l) => l.kind === "text");
          if (textLayers.length === 0) {
            throw new Error("Please select a text layer first.");
          }

          for (const layer of textLayers) {
            const original = layer.textItem.contents;
            if (!original) continue;

            let converted = "";
            if (currentMode === "tanglish") {
              converted = window.SentamilConverter.unicodeToSentamil(window.SentamilConverter.tanglishToTamil(original), "ansi");
            } else if (currentMode === "uni2sen") {
              converted = window.SentamilConverter.unicodeToSentamil(original, "ansi");
            } else {
              converted = window.SentamilConverter.sentamilToUnicode(original, "ansi");
            }

            try { layer.textItem.capitalization = "normal"; } catch (e) {}
            layer.textItem.contents = converted;
            if (fontName && currentMode !== "sen2uni") {
              try { layer.textItem.font = fontName; } catch (fErr) {}
            }

            inputBox.value = original;
            outputBox.value = converted;
            count++;
          }
        }, { commandName: "Convert Text In-Place" });

        updateCounts();
        showToast(`Converted ${count} layer(s) in-place!`, "success");
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  }

  // Batch Convert All Layers
  if (btnConvertAllLayers) {
    btnConvertAllLayers.addEventListener("click", async () => {
      if (!checkPhotoshop()) return;
      const fontName = fontNameInput ? fontNameInput.value.trim() : "SR-Tamil001";

      function findAllTextLayers(container) {
        let results = [];
        for (const layer of container.layers) {
          if (layer.kind === "text") {
            results.push(layer);
          } else if (layer.layers && layer.layers.length > 0) {
            results = results.concat(findAllTextLayers(layer));
          }
        }
        return results;
      }

      try {
        let count = 0;
        await psCore.executeAsModal(async () => {
          const doc = psApp.activeDocument;
          const allTextLayers = findAllTextLayers(doc);
          if (allTextLayers.length === 0) {
            throw new Error("No text layers found in document.");
          }

          for (const layer of allTextLayers) {
            const original = layer.textItem.contents;
            if (!original) continue;

            let converted = "";
            if (currentMode === "tanglish") {
              converted = window.SentamilConverter.unicodeToSentamil(window.SentamilConverter.tanglishToTamil(original), "ansi");
            } else if (currentMode === "uni2sen") {
              converted = window.SentamilConverter.unicodeToSentamil(original, "ansi");
            } else {
              converted = window.SentamilConverter.sentamilToUnicode(original, "ansi");
            }

            try { layer.textItem.capitalization = "normal"; } catch (e) {}
            layer.textItem.contents = converted;
            if (fontName && currentMode !== "sen2uni") {
              try { layer.textItem.font = fontName; } catch (fErr) {}
            }
            count++;
          }
        }, { commandName: "Batch Convert All Layers" });

        showToast(`Batch converted ${count} text layers!`, "success");
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  }

  /* ========================================================
     SESSION STORAGE & RICH FONT DROPDOWN WITH FAVORITES
     ======================================================== */
  const SESSION_TEXT_KEY = "sentamil_session_text_v2";
  const SESSION_MODE_KEY = "sentamil_session_mode_v2";
  const SESSION_FONT_KEY = "sentamil_session_font_v2";
  const FAVORITE_FONTS_KEY = "sentamil_favorite_fonts_v2";

  // Legacy fallback keys
  const LEGACY_TEXT_KEY = "sentamil_session_text";
  const LEGACY_FONT_KEY = "sentamil_session_font";
  const LEGACY_MODE_KEY = "sentamil_session_mode";
  const LEGACY_SAVED_KEY = "sentamil_saved_fonts_list";

  const DEFAULT_FAVORITE_FONTS = [
    "SR-Tamil001",
    "SR-Tamil",
    "Senthamil",
    "STMZH",
    "SaiIndira",
    "Bamini",
    "Anek Tamil",
    "Nirmala UI"
  ];

  // Complete catalog of fonts (330+ SR Fonts + Classics + Tamil Unicode)
  const ALL_FONTS_CATALOG = [];

  // 1. Primary Default SR-Tamil001
  ALL_FONTS_CATALOG.push({ name: "SR-Tamil001", type: "sr" });

  // 2. Numbered SR-Tamil002 to SR-Tamil331
  for (let i = 2; i <= 331; i++) {
    const numStr = ("000" + i).slice(-3);
    ALL_FONTS_CATALOG.push({ name: "SR-Tamil" + numStr, type: "sr" });
  }

  // 3. Classic ANSI SR fonts
  const CLASSIC_SR_FONTS = [
    "SR-Tamil",
    "SR-Tamil-Bold",
    "Senthamil",
    "Senthamil-Bold",
    "STMZH",
    "SaiTamil",
    "SaiIndira",
    "Bamini",
    "Vanavil-Avvaiyar",
    "SHREE-TAM-0802",
    "Amudham",
    "Kavitha",
    "Vaigai"
  ];
  CLASSIC_SR_FONTS.forEach((f) => {
    if (!ALL_FONTS_CATALOG.some((x) => x.name.toLowerCase() === f.toLowerCase())) {
      ALL_FONTS_CATALOG.push({ name: f, type: "sr" });
    }
  });

  // 4. Tamil Unicode Fonts
  const UNICODE_FONTS = [
    "Nirmala UI",
    "Anek Tamil",
    "Latha",
    "Vijaya",
    "Noto Sans Tamil",
    "Baloo Thambi 2",
    "Mukta Malar",
    "Catamaran"
  ];
  UNICODE_FONTS.forEach((f) => {
    ALL_FONTS_CATALOG.push({ name: f, type: "uni" });
  });

  // UI Elements for Font Dropdown & Favorites
  const fontDropdownContainer = document.querySelector(".font-dropdown-container");
  const fontDropdownTrigger = document.getElementById("fontDropdownTrigger");
  const currentFontDisplay = document.getElementById("currentFontDisplay");
  const currentFontBadge = document.getElementById("currentFontBadge");
  const triggerStarIcon = document.getElementById("triggerStarIcon");
  const fontDropdownPopover = document.getElementById("fontDropdownPopover");
  const fontSearchInput = document.getElementById("fontSearchInput");
  const btnFontSearchClear = document.getElementById("btnFontSearchClear");
  const fontListScroll = document.getElementById("fontListScroll");
  const savedFontsChips = document.getElementById("savedFontsChips");
  const customFontInput = document.getElementById("customFontInput");
  const btnApplyCustomFont = document.getElementById("btnApplyCustomFont");

  const tabFontAll = document.getElementById("tabFontAll");
  const tabFontFavorites = document.getElementById("tabFontFavorites");
  const tabFontSR = document.getElementById("tabFontSR");
  const tabFontUni = document.getElementById("tabFontUni");

  const countFontAll = document.getElementById("countFontAll");
  const countFontFav = document.getElementById("countFontFav");
  const countFontSR = document.getElementById("countFontSR");
  const countFontUni = document.getElementById("countFontUni");

  let currentFontFilter = "all"; // 'all' | 'favorites' | 'sr' | 'uni'
  let currentFontSearchQuery = "";

  function getFavoriteFonts() {
    try {
      const raw = localStorage.getItem(FAVORITE_FONTS_KEY) || localStorage.getItem(LEGACY_SAVED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {}
    return [...DEFAULT_FAVORITE_FONTS];
  }

  function setFavoriteFonts(list) {
    try {
      localStorage.setItem(FAVORITE_FONTS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function isFontFavorite(fontName) {
    if (!fontName) return false;
    const favs = getFavoriteFonts();
    return favs.some((f) => f.toLowerCase() === fontName.toLowerCase());
  }

  function toggleFavoriteFont(fontName) {
    if (!fontName) return;
    let favs = getFavoriteFonts();
    const existingIndex = favs.findIndex((f) => f.toLowerCase() === fontName.toLowerCase());
    const isNowFav = existingIndex === -1;

    if (existingIndex !== -1) {
      favs.splice(existingIndex, 1);
    } else {
      favs.unshift(fontName);
    }

    setFavoriteFonts(favs);
    renderFavoriteChips();
    updateFilterCounts();
    renderFontList();
    updateTriggerDisplay();

    showToast(
      isNowFav ? `★ Added "${fontName}" to Favorites` : `Removed "${fontName}" from Favorites`,
      "info",
      1500
    );
  }

  function getActiveFontName() {
    return (fontNameInput && fontNameInput.value.trim()) ? fontNameInput.value.trim() : "SR-Tamil001";
  }

  function updateTriggerDisplay() {
    const activeFont = getActiveFontName();
    if (currentFontDisplay) {
      currentFontDisplay.textContent = activeFont;
    }
    const isUni = UNICODE_FONTS.some((u) => u.toLowerCase() === activeFont.toLowerCase());
    if (currentFontBadge) {
      currentFontBadge.textContent = isUni ? "Unicode" : "SR Font";
      if (isUni) {
        currentFontBadge.classList.add("uni");
      } else {
        currentFontBadge.classList.remove("uni");
      }
    }
    if (triggerStarIcon) {
      const isFav = isFontFavorite(activeFont);
      triggerStarIcon.textContent = isFav ? "★" : "☆";
      triggerStarIcon.className = "star-trigger-icon" + (isFav ? " is-favorite" : "");
      triggerStarIcon.title = isFav ? "Starred favorite font (click to unstar)" : "Click to mark as favorite font";
    }
  }

  function selectFont(fontName) {
    if (!fontName) return;
    if (fontNameInput) {
      fontNameInput.value = fontName;
    }
    saveSessionFont(fontName);
    updateTriggerDisplay();
    renderFavoriteChips();
    closeFontDropdown();
    showToast(`Font selected: ${fontName}`, "info", 1400);
  }

  function updateFilterCounts() {
    const favs = getFavoriteFonts();
    const srTotal = ALL_FONTS_CATALOG.filter((f) => f.type === "sr").length;
    const uniTotal = ALL_FONTS_CATALOG.filter((f) => f.type === "uni").length;

    if (countFontAll) countFontAll.textContent = ALL_FONTS_CATALOG.length;
    if (countFontFav) countFontFav.textContent = favs.length;
    if (countFontSR) countFontSR.textContent = srTotal;
    if (countFontUni) countFontUni.textContent = uniTotal;
  }

  function renderFavoriteChips() {
    if (!savedFontsChips) return;
    savedFontsChips.innerHTML = "";
    const favs = getFavoriteFonts();
    const active = getActiveFontName().toLowerCase();

    favs.forEach((font) => {
      const chip = document.createElement("div");
      chip.className = "font-chip" + (font.toLowerCase() === active ? " active" : "");
      chip.title = `Click to use favorite font: ${font}`;

      const starSpan = document.createElement("span");
      starSpan.style.color = "#f59e0b";
      starSpan.textContent = "★ ";
      chip.appendChild(starSpan);

      const nameSpan = document.createElement("span");
      nameSpan.textContent = font;
      chip.appendChild(nameSpan);

      const delBtn = document.createElement("span");
      delBtn.className = "font-chip-del";
      delBtn.innerHTML = "&times;";
      delBtn.title = `Remove ${font} from favorites`;
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavoriteFont(font);
      });
      chip.appendChild(delBtn);

      chip.addEventListener("click", () => {
        selectFont(font);
      });

      savedFontsChips.appendChild(chip);
    });
  }

  function renderFontList() {
    if (!fontListScroll) return;
    fontListScroll.innerHTML = "";

    const activeFont = getActiveFontName().toLowerCase();
    const query = currentFontSearchQuery.toLowerCase().trim();
    const favs = getFavoriteFonts().map((f) => f.toLowerCase());

    let list = ALL_FONTS_CATALOG;

    // Apply Filter Tab
    if (currentFontFilter === "favorites") {
      list = list.filter((f) => favs.includes(f.name.toLowerCase()));
    } else if (currentFontFilter === "sr") {
      list = list.filter((f) => f.type === "sr");
    } else if (currentFontFilter === "uni") {
      list = list.filter((f) => f.type === "uni");
    }

    // Apply Search Query
    if (query) {
      list = list.filter((f) => f.name.toLowerCase().includes(query));
    }

    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "font-empty-state";
      if (currentFontFilter === "favorites") {
        empty.innerHTML = `No favorite fonts yet.<br>Click the <strong style="color:#f59e0b">☆</strong> star icon on any font to favorite it!`;
      } else {
        empty.textContent = `No fonts matching "${currentFontSearchQuery}"`;
      }
      fontListScroll.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();

    list.forEach((item) => {
      const row = document.createElement("div");
      const isAct = item.name.toLowerCase() === activeFont;
      const isFav = favs.includes(item.name.toLowerCase());

      row.className = "font-item-row" + (isAct ? " active" : "");
      row.title = `Click to select font: ${item.name}`;

      const left = document.createElement("div");
      left.className = "font-item-left";

      const name = document.createElement("span");
      name.className = "font-item-name";
      name.textContent = item.name;
      left.appendChild(name);

      const badge = document.createElement("span");
      badge.className = "font-item-badge" + (item.type === "uni" ? " uni" : "");
      badge.textContent = item.type === "uni" ? "Uni" : "SR";
      left.appendChild(badge);

      row.appendChild(left);

      // Favorite Star Icon
      const star = document.createElement("span");
      star.className = "font-item-star" + (isFav ? " is-fav" : "");
      star.textContent = isFav ? "★" : "☆";
      star.title = isFav ? `Unstar "${item.name}" from favorites` : `Star "${item.name}" as favorite`;
      star.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavoriteFont(item.name);
      });

      row.appendChild(star);

      // Select row
      row.addEventListener("click", () => {
        selectFont(item.name);
      });

      frag.appendChild(row);
    });

    fontListScroll.appendChild(frag);
  }

  function openFontDropdown() {
    if (!fontDropdownPopover) return;
    fontDropdownPopover.style.display = "flex";
    if (fontDropdownContainer) fontDropdownContainer.classList.add("open");
    renderFontList();
    if (fontSearchInput) {
      fontSearchInput.value = "";
      currentFontSearchQuery = "";
      if (btnFontSearchClear) btnFontSearchClear.style.display = "none";
      setTimeout(() => fontSearchInput.focus(), 50);
    }
  }

  function closeFontDropdown() {
    if (!fontDropdownPopover) return;
    fontDropdownPopover.style.display = "none";
    if (fontDropdownContainer) fontDropdownContainer.classList.remove("open");
  }

  function toggleFontDropdown() {
    if (fontDropdownPopover && fontDropdownPopover.style.display !== "none") {
      closeFontDropdown();
    } else {
      openFontDropdown();
    }
  }

  // Dropdown Filter Tab Clicks
  [
    { btn: tabFontAll, filter: "all" },
    { btn: tabFontFavorites, filter: "favorites" },
    { btn: tabFontSR, filter: "sr" },
    { btn: tabFontUni, filter: "uni" }
  ].forEach(({ btn, filter }) => {
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      [tabFontAll, tabFontFavorites, tabFontSR, tabFontUni].forEach((b) => b && b.classList.remove("active"));
      btn.classList.add("active");
      currentFontFilter = filter;
      renderFontList();
    });
  });

  // Dropdown Search Input
  if (fontSearchInput) {
    fontSearchInput.addEventListener("input", () => {
      currentFontSearchQuery = fontSearchInput.value;
      if (btnFontSearchClear) {
        btnFontSearchClear.style.display = currentFontSearchQuery ? "inline-block" : "none";
      }
      renderFontList();
    });
  }

  if (btnFontSearchClear) {
    btnFontSearchClear.addEventListener("click", (e) => {
      e.stopPropagation();
      if (fontSearchInput) {
        fontSearchInput.value = "";
        currentFontSearchQuery = "";
        btnFontSearchClear.style.display = "none";
        fontSearchInput.focus();
        renderFontList();
      }
    });
  }

  // Trigger Clicks
  if (fontDropdownTrigger) {
    fontDropdownTrigger.addEventListener("click", (e) => {
      if (e.target === triggerStarIcon || (triggerStarIcon && triggerStarIcon.contains(e.target))) {
        e.stopPropagation();
        toggleFavoriteFont(getActiveFontName());
        return;
      }
      toggleFontDropdown();
    });
  }

  if (triggerStarIcon) {
    triggerStarIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavoriteFont(getActiveFontName());
    });
  }

  // Custom Font Input
  if (btnApplyCustomFont) {
    btnApplyCustomFont.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!customFontInput) return;
      const customName = customFontInput.value.trim();
      if (!customName) {
        showToast("Please enter a font name", "warning");
        return;
      }
      if (!ALL_FONTS_CATALOG.some((f) => f.name.toLowerCase() === customName.toLowerCase())) {
        ALL_FONTS_CATALOG.unshift({ name: customName, type: "sr" });
      }
      selectFont(customName);
      customFontInput.value = "";
    });
  }

  if (customFontInput) {
    customFontInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (btnApplyCustomFont) btnApplyCustomFont.click();
      }
    });
  }

  // Close dropdown on outside click
  document.addEventListener("click", (e) => {
    if (fontDropdownPopover && fontDropdownPopover.style.display !== "none") {
      if (!fontDropdownPopover.contains(e.target) && !fontDropdownTrigger.contains(e.target)) {
        closeFontDropdown();
      }
    }
  });

  /* ========================================================
     SESSION PERSISTENCE IMPLEMENTATION
     ======================================================== */
  function saveSessionText() {
    if (!inputBox) return;
    try {
      localStorage.setItem(SESSION_TEXT_KEY, inputBox.value);
    } catch (e) {}
  }

  function clearSessionText() {
    try {
      localStorage.removeItem(SESSION_TEXT_KEY);
      localStorage.removeItem(LEGACY_TEXT_KEY);
    } catch (e) {}
  }

  function saveSessionFont(fontName) {
    const val = fontName || (fontNameInput ? fontNameInput.value.trim() : "SR-Tamil001");
    try {
      localStorage.setItem(SESSION_FONT_KEY, val);
      localStorage.setItem(LEGACY_FONT_KEY, val);
    } catch (e) {}
  }

  function saveSessionMode(mode) {
    try {
      localStorage.setItem(SESSION_MODE_KEY, mode);
      localStorage.setItem(LEGACY_MODE_KEY, mode);
    } catch (e) {}
  }

  function restoreSession() {
    try {
      // 1. Initialize favorites & counts
      updateFilterCounts();
      renderFavoriteChips();

      // 2. Restore active font preference
      const savedFont = localStorage.getItem(SESSION_FONT_KEY) || localStorage.getItem(LEGACY_FONT_KEY);
      const activeFont = savedFont && savedFont.trim() ? savedFont.trim() : "SR-Tamil001";
      if (fontNameInput) {
        fontNameInput.value = activeFont;
      }
      updateTriggerDisplay();

      // 3. Restore mode
      const savedMode = localStorage.getItem(SESSION_MODE_KEY) || localStorage.getItem(LEGACY_MODE_KEY);
      if (savedMode && ["tanglish", "uni2sen", "sen2uni"].includes(savedMode)) {
        setMode(savedMode);
      } else {
        setMode("tanglish");
      }

      // 4. Restore input text & perform instant auto-conversion
      const savedText = localStorage.getItem(SESSION_TEXT_KEY) || localStorage.getItem(LEGACY_TEXT_KEY);
      if (savedText && inputBox) {
        inputBox.value = savedText;
        doConversion();
        updateCounts();
        showToast("Previous session restored (Text & Font)", "success", 2000);
      } else {
        updateCounts();
      }
    } catch (err) {
      console.warn("Session restore error:", err);
    }
  }

  // Extra safeguards to save on input, change, keyup, and window unload
  if (inputBox) {
    inputBox.addEventListener("change", saveSessionText);
    inputBox.addEventListener("keyup", saveSessionText);
  }

  window.addEventListener("beforeunload", () => {
    saveSessionText();
    saveSessionFont();
    saveSessionMode(currentMode);
  });

  window.addEventListener("pagehide", () => {
    saveSessionText();
    saveSessionFont();
    saveSessionMode(currentMode);
  });

  // Restore previous session text, font, mode on startup
  restoreSession();

  /* ========================================================
     FIRST-TIME USER SPLASH SCREEN ONBOARDING
     ======================================================== */
  const SPLASH_STORAGE_KEY = "sentamil_converter_splash_seen_v1";
  const splashModal = document.getElementById("splashModal");
  const btnDismissSplash = document.getElementById("btnDismissSplash");
  const chkDoNotShowAgain = document.getElementById("chkDoNotShowAgain");
  const btnHelpGuide = document.getElementById("btnHelpGuide");

  function openSplashScreen() {
    if (splashModal) {
      splashModal.style.display = "flex";
    }
  }

  function closeSplashScreen() {
    if (splashModal) {
      splashModal.style.display = "none";
    }
    if (chkDoNotShowAgain && chkDoNotShowAgain.checked) {
      try {
        localStorage.setItem(SPLASH_STORAGE_KEY, "true");
      } catch (e) {}
    }
  }

  if (btnDismissSplash) {
    btnDismissSplash.addEventListener("click", closeSplashScreen);
  }

  if (btnHelpGuide) {
    btnHelpGuide.addEventListener("click", openSplashScreen);
  }

  if (splashModal) {
    splashModal.addEventListener("click", (e) => {
      if (e.target === splashModal) {
        closeSplashScreen();
      }
    });
  }

  // Check on startup: Show splash for first-time users
  try {
    const hasSeenSplash = localStorage.getItem(SPLASH_STORAGE_KEY);
    if (!hasSeenSplash) {
      setTimeout(openSplashScreen, 180);
    }
  } catch (err) {}
});
