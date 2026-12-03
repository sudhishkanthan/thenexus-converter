# Sen-Tamil Converter & Tanglish Studio by Nexus Path Studios
### (SR Font Style Tamil Text Converter & Transliteration Engine for Adobe Photoshop)

A professional, high-precision Tamil text converter plugin and script for **Adobe Photoshop**, developed by **Nexus Path Studios** to convert modern **Unicode Tamil** and **phonetic Thanglish** into **Sentamil / SR Font style (STMZH)** legacy encoding (and vice-versa).

---

## 🌟 Key Features

- **⌨️ Real-Time Thanglish Transliteration & Word Suggestions:**
  - Type naturally in English/Thanglish (e.g., `vanakkam nanba`, `kaalai vanakkam`, `iniya piranthanaal vaazhthukkal`).
  - **Live Tamil Word Suggestions:** Suggests correct Tamil Unicode words as you type (e.g. `வணக்கம்`, `நண்பா`, `வாழ்க`), showing both the Tamil Unicode letter and its corresponding SR Font glyph (`kðÂïD`, `åõÃV`, `kVµï`).
  - Click any suggestion pill to pick or auto-complete words.
  - Automatically translates to Tamil Unicode AND encodes directly to Sentamil (SR) font style.
- **Accurate 329-Glyph Mapping:** Full support for vowels (உயிரெழுத்துக்கள்), consonants (மெய்யெழுத்துக்கள்), compound letters (உயிர்மெய் எழுத்துக்கள்), Grantha characters (ஜ, ஷ, ஸ, ஹ, க்ஷ, ஸ்ரீ), pulli ligatures, and decomposed vowel sequences (e.g. `ெ` + `ா` -> `ொ`).
- **Two Encoding Modes:**
  - **Standard ANSI (SR-Tamil / STMZH):** Windows-1252 character range (0x20–0xFF) used by standard TrueType Tamil fonts.
  - **Symbol / PUA (\uF000–\uF0FF):** Private Use Area glyph mapping for TrueType symbol fonts in Photoshop.
- **Three Conversion Directions:**
  1. `Thanglish ➔ Tamil Unicode & Sentamil (SR)`
  2. `Unicode ➔ Sentamil (SR)`
  3. `Sentamil (SR) ➔ Unicode`
- **Photoshop Layer Automation:**
  - **Apply to Active Layer:** Injects converted SR-Tamil text directly into selected text layer and assigns the font (e.g. `SR-Tamil`).
  - **Batch Convert All Layers:** Automatically iterates through all text layers and layer groups in the active PSD document.
  - **Get from Layer:** Reads text from Photoshop layer for fast conversion.
- **Multiple Ways to Run:**
  1. **Standalone Windows Installer** (`Setup_SenTamil_Converter.exe`) with auto-detection of all installed Photoshop versions.
  2. **ExtendScript `.jsx` Script** (`Sentamil_Converter.jsx`, runs on Photoshop CS6, CC 2018–2026+).
  3. **UXP Plugin Panel** (`index.html`, native docked panel for Photoshop CC 2021+).
  4. **Interactive Web Studio** (`test_converter.html`, runs in any browser).

---

## 📂 Project Structure

```
photoshop-sentamil-converter-plugin/
├── Setup_SenTamil_Converter.exe # 1-Click GUI Installer for Windows (Auto-detects Photoshop)
├── Sentamil_Converter.jsx       # Photoshop ExtendScript script (CS6 - 2026+) with Tanglish support
├── LOGO.png                     # Nexus Path Studios Branding Banner
├── manifest.json                # Photoshop UXP Plugin Manifest (v5)
├── index.html                   # Photoshop UXP Plugin Panel UI
├── style.css                    # Adobe Spectrum-styled dark UI
├── converter.js                 # Universal conversion engine with 329 glyph mappings & Tanglish rules
├── plugin.js                    # Photoshop UXP API layer integration (batchPlay & DOM)
├── test_converter.html          # Interactive standalone Tanglish & Sentamil Studio
├── install_to_photoshop.bat     # Alternative Batch script installer
└── README.md                    # Complete documentation and setup guide
```

---

## 🚀 How to Install & Use

### Option 1: 1-Click Setup File (`Setup_SenTamil_Converter.exe`) — *Recommended*

1. Double-click [**`Setup_SenTamil_Converter.exe`**](file:///C:/Users/sudhi/.gemini/antigravity-ide/scratch/photoshop-sentamil-converter-plugin/Setup_SenTamil_Converter.exe).
2. The setup wizard displays the **Nexus Path Studios** logo and automatically detects all installed Photoshop versions on your PC (e.g. Adobe Photoshop 2026, 2025, etc.).
3. Click **`>> INSTALL NOW <<`**.
4. Restart Photoshop — the converter is now permanently ready under:  
   👉 **`File > Scripts > Sentamil_Converter`**!

---

### Option 2: Run Directly Inside Photoshop (CS6 to CC 2026+)

1. Launch **Adobe Photoshop**.
2. Go to `File > Scripts > Browse...` and select `Sentamil_Converter.jsx`.
3. Choose **`Thanglish -> Tamil & SR`** mode:
   - Type in English (e.g. `vanakkam nanba, thamizh vaazhga`).
   - The preview box immediately translates to Tamil Unicode (`வணக்கம் நண்பா, தமிழ் வாழ்க!`), suggestions appear below it, and the output box displays the Sentamil SR characters (`kðÂïD åõÃV, >tµ kVµï!`).
   - Click **`Apply to Active Layer`** to apply it directly to your text layer in Photoshop with font set to `SR-Tamil`!

---

### Option 3: Interactive Web Studio (`test_converter.html`)

Open [`test_converter.html`](file:///C:/Users/sudhi/.gemini/antigravity-ide/scratch/photoshop-sentamil-converter-plugin/test_converter.html) in your browser to experience the **Tanglish Typing Studio** with live word suggestions, preset buttons, and 1-click clipboard copy!

---

## 🔡 Supported Fonts

The converter is tailored for all Sentamil / SR / STMZH style fonts, including:
- **SR-Tamil** (SR-01, SR-02, SR-03, etc.)
- **Senthamil** / **Sentamil** series
- **STMZH** / **STMZHP** fonts
- **SaiIndira** / **SaiTamil** series
- **Bamini** / **Amudham** (ANSI layout compatible)

---
*Developed by Nexus Path Studios.*
