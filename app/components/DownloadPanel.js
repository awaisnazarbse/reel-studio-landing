"use client";

import { useState } from "react";

const INSTALLER_NAME = "Reel Studio Setup 1.0.0.exe";
const INSTALLER_SIZE = "375.7 MB";

export default function DownloadPanel({ downloadUrl }) {
  const [showHostHelp, setShowHostHelp] = useState(false);
  const hasDownloadUrl = Boolean(downloadUrl && downloadUrl.trim());

  return (
    <div className="download-box">
      <div>
        <span className="section-kicker mono">Free Download · Windows PC</span>
        <h3>Download Reel Studio</h3>
        <p className="download-desc">
          Install it just like any normal Windows app. The first time you open
          it, click the <strong>1-Click AI Setup</strong> button inside the
          app and everything gets ready automatically.
        </p>

        <div className="hero-actions">
          {hasDownloadUrl ? (
            <a
              href={downloadUrl}
              download={INSTALLER_NAME}
              className="btn btn-primary"
            >
              Download for Windows ({INSTALLER_SIZE})
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setShowHostHelp((prev) => !prev)}
              className="btn btn-primary"
            >
              Download for Windows ({INSTALLER_SIZE})
            </button>
          )}
          <a href="#workflow" className="btn btn-secondary">
            How It Works
          </a>
        </div>

        {!hasDownloadUrl && showHostHelp ? (
          <div className="setup-notice">
            <strong>Download link setup pending:</strong> Upload{" "}
            <code>{INSTALLER_NAME}</code> to GitHub Releases and set{" "}
            <code>NEXT_PUBLIC_DOWNLOAD_URL</code> in Vercel so visitors can
            download it in one click.
          </div>
        ) : null}
      </div>

      <div>
        <div className="wb-label mono" style={{ color: "var(--ink-muted)" }}>
          Good to Know
        </div>
        <ul className="req-list">
          <li>
            <span>Works On</span>
            <strong>Windows 10 &amp; Windows 11</strong>
          </li>
          <li>
            <span>Download Size</span>
            <strong>{INSTALLER_SIZE}</strong>
          </li>
          <li>
            <span>Languages</span>
            <strong>English, Urdu &amp; Roman Urdu</strong>
          </li>
          <li>
            <span>Monthly Fee</span>
            <strong>None — runs on your own PC</strong>
          </li>
          <li>
            <span>Saved Videos</span>
            <strong>Documents → Reel Studio</strong>
          </li>
        </ul>
      </div>
    </div>
  );
}
