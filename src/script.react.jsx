import React, { useState } from "react";

function parseVttToText(raw) {
  if (typeof raw !== "string" || !raw) return "";

  const normalized = raw.replace(/\r\n|\r/g, "\n");
  const lines = normalized.split("\n");

  const timestampRegex = /^\d{1,2}:\d{2}:\d{2}[\.,]\d{3}\s*-->\s*\d{1,2}:\d{2}:\d{2}[\.,]\d{3}/;
  const cueNumberRegex = /^\d+$/;

  const textLines = [];

  let inHeader = true;
  let inNote = false;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (inHeader) {
      if (line === "") inHeader = false;
      continue;
    }

    if (/^NOTE/i.test(line)) {
      inNote = true;
      continue;
    }

    if (inNote) {
      if (line === "") inNote = false;
      continue;
    }

    if (!line) continue;
    if (timestampRegex.test(line)) continue;
    if (cueNumberRegex.test(line)) continue;

    const nextLine = i + 1 < lines.length ? lines[i + 1].trim() : "";
    if (nextLine && timestampRegex.test(nextLine)) continue;

    textLines.push(line);
  }

  return textLines.join("\n");
}

export default function VttToTxtTool() {
  const [transcript, setTranscript] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files && event.target.files[0];
    setError("");

    if (!file) {
      setTranscript("");
      setFileName("");
      return;
    }

    if (!/\.vtt$/i.test(file.name)) {
      setError("Please select a .vtt file.");
      setTranscript("");
      setFileName("");
      event.target.value = "";
      return;
    }

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      const raw = typeof e.target?.result === "string" ? e.target.result : "";
      const txt = parseVttToText(raw);
      setTranscript(txt);
      if (!txt) setError("No transcript text detected in this VTT file.");
    };
    reader.onerror = () => {
      setError("There was a problem reading that file.");
    };

    reader.readAsText(file);
  };

  const handleDownloadTxt = () => {
    if (!transcript) {
      setError("Nothing to download yet – upload a VTT file first.");
      return;
    }

    const blob = new Blob([transcript], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (fileName.replace(/\.vtt$/i, "") || "transcript") + ".txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-6 space-y-4">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-slate-50">VTT ➜ TXT Transcript Converter</h1>
          <p className="text-sm text-slate-400">
            Upload a <code className="bg-slate-800 px-1.5 py-0.5 rounded text-xs">.vtt</code> subtitle file and get a
            clean transcript with all timestamps removed.
          </p>
        </header>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-200">VTT file</label>
          <label className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-800/60 border border-slate-700 rounded-xl cursor-pointer hover:bg-slate-800 transition">
            <div className="flex flex-col">
              <span className="text-sm text-slate-100">{fileName || "Choose a .vtt file"}</span>
              <span className="text-xs text-slate-500">Click to browse your computer</span>
            </div>
            <span className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-600 text-slate-100">Browse</span>
            <input type="file" accept=".vtt" className="hidden" onChange={handleFileChange} />
          </label>
          {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-200">Transcript (TXT)</label>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="text-xs px-3 py-1.5 rounded-lg border border-emerald-500/70 text-emerald-100 hover:bg-emerald-500/10 disabled:opacity-40 disabled:cursor-not-allowed"
              disabled={!transcript}
            >
              Download .txt
            </button>
          </div>
          <textarea
            className="w-full h-64 bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 font-mono resize-y focus:outline-none focus:ring-1 focus:ring-emerald-500/60"
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Your transcript will appear here once you upload a VTT file."
          />
          <p className="text-[11px] text-slate-500">
            You can edit the text above before downloading. Timestamps, cue numbers, and the WEBVTT header are removed
            automatically.
          </p>
        </div>
      </div>
    </div>
  );
}
