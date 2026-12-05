"use client";

import { useState } from "react";

const MODES = {
  flow: {
    label: "Google Flow / Video Clip",
    sub: "Use your AI clips with automatic captions",
    badge: "AI VIDEO + CAPTIONS",
    spec: "Drop in one or more clips from Google Flow. Keep the original voice or replace it with a new voiceover and synced captions.",
  },
  avatar: {
    label: "AI Talking Presenter",
    sub: "Make a presenter video or photo speak your script",
    badge: "TALKING PRESENTER",
    spec: "Update what your presenter says using any voiceover without re-shooting, keeping natural body and mouth movement.",
  },
  voice: {
    label: "Voice + Captions",
    sub: "Turn any script or audio into a clean reel",
    badge: "VOICE + CAPTIONS",
    spec: "Write your script, generate a natural English or Urdu voiceover, and export a clean vertical video with highlighted captions.",
  },
};

const CAPTIONS = {
  en: {
    headline: "No Timeline. Just Create.",
    sub: "Ready-to-post vertical reels",
    dir: "ltr",
    active: "Write",
    rest: "your reel.",
  },
  ur: {
    headline: "بغیر ایڈیٹر کے ریل بنائیں",
    sub: "اردو، رومن اردو اور انگلش کیپشنز",
    dir: "rtl",
    active: "کیپشنز",
    rest: "خودکار لگیں گے۔",
  },
  roman: {
    headline: "Bina Editor Ke Reel Banayein",
    sub: "Auto Voice + Roman Urdu Captions",
    dir: "ltr",
    active: "Aawaz",
    rest: "aur captions ready.",
  },
};

export default function StudioPreview() {
  const [mode, setMode] = useState("flow");
  const [lang, setLang] = useState("roman");

  const activeMode = MODES[mode];
  const activeCaption = CAPTIONS[lang];

  return (
    <div className="workbench" aria-label="Interactive Reel Studio preview">
      <div className="workbench-bar">
        <div className="workbench-dots">
          <span />
          <span />
          <span />
        </div>
        <span>Reel Studio Preview</span>
        <span className="mono">9:16 Vertical</span>
      </div>

      <div className="workbench-body">
        <div className="wb-controls">
          <div>
            <div className="wb-label mono">Choose Style</div>
            <div className="wb-tabs">
              {Object.entries(MODES).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMode(key)}
                  className={`wb-tab ${mode === key ? "active" : ""}`}
                >
                  {item.label}
                  <small>{item.sub}</small>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="wb-label mono">Caption Language</div>
            <div className="wb-lang-row">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`wb-chip ${lang === "en" ? "active" : ""}`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("ur")}
                className={`wb-chip ${lang === "ur" ? "active" : ""}`}
              >
                Urdu (اردو)
              </button>
              <button
                type="button"
                onClick={() => setLang("roman")}
                className={`wb-chip ${lang === "roman" ? "active" : ""}`}
              >
                Roman Urdu
              </button>
            </div>
          </div>

          <div className="wb-spec-box">{activeMode.spec}</div>
        </div>

        <div className="wb-phone">
          <div className="wb-phone-top">
            <span className="wb-badge mono">{activeMode.badge}</span>
            <div className="wb-headline" dir={activeCaption.dir}>
              {activeCaption.headline}
            </div>
            <div className="wb-sub" dir={activeCaption.dir}>
              {activeCaption.sub}
            </div>
          </div>

          <div className="wb-caption-pill" dir={activeCaption.dir}>
            <span className="active-word">{activeCaption.active}</span>{" "}
            <span>{activeCaption.rest}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
