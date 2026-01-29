function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import { c as _c } from "react/compiler-runtime";
import React, { useState } from "react";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function parseVttToText(raw) {
  if (typeof raw !== "string" || !raw) return "";
  var normalized = raw.replace(/\r\n|\r/g, "\n");
  var lines = normalized.split("\n");
  var timestampRegex = /^\d{1,2}:\d{2}:\d{2}[\.,]\d{3}\s*-->\s*\d{1,2}:\d{2}:\d{2}[\.,]\d{3}/;
  var cueNumberRegex = /^\d+$/;
  var textLines = [];
  var inHeader = true;
  var inNote = false;
  for (var i = 0; i < lines.length; i++) {
    var rawLine = lines[i];
    var line = rawLine.trim();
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
    var nextLine = i + 1 < lines.length ? lines[i + 1].trim() : "";
    if (nextLine && timestampRegex.test(nextLine)) continue;
    textLines.push(line);
  }
  return textLines.join("\n");
}
export default function VttToTxtTool() {
  var $ = _c(35);
  var _useState = useState(""),
    _useState2 = _slicedToArray(_useState, 2),
    transcript = _useState2[0],
    setTranscript = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    fileName = _useState4[0],
    setFileName = _useState4[1];
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    error = _useState6[0],
    setError = _useState6[1];
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = function t0(event) {
      var file = event.target.files && event.target.files[0];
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
      var reader = new FileReader();
      reader.onload = function (e) {
        var _e$target;
        var raw = typeof ((_e$target = e.target) === null || _e$target === void 0 ? void 0 : _e$target.result) === "string" ? e.target.result : "";
        var txt = parseVttToText(raw);
        setTranscript(txt);
        if (!txt) {
          setError("No transcript text detected in this VTT file.");
        }
      };
      reader.onerror = function () {
        setError("There was a problem reading that file.");
      };
      reader.readAsText(file);
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  var handleFileChange = t0;
  var t1;
  if ($[1] !== fileName || $[2] !== transcript) {
    t1 = function t1() {
      if (!transcript) {
        setError("Nothing to download yet \u2013 upload a VTT file first.");
        return;
      }
      var blob = new Blob([transcript], {
        type: "text/plain;charset=utf-8"
      });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = (fileName.replace(/\.vtt$/i, "") || "transcript") + ".txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    };
    $[1] = fileName;
    $[2] = transcript;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  var handleDownloadTxt = t1;
  var t2;
  if ($[4] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx("h1", {
      className: "text-2xl font-semibold text-slate-50",
      children: "VTT \u279C TXT Transcript Converter"
    });
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  var t3;
  if ($[5] === Symbol["for"]("react.memo_cache_sentinel")) {
    t3 = /*#__PURE__*/_jsxs("header", {
      className: "space-y-1",
      children: [t2, /*#__PURE__*/_jsxs("p", {
        className: "text-sm text-slate-400",
        children: ["Upload a ", /*#__PURE__*/_jsx("code", {
          className: "bg-slate-800 px-1.5 py-0.5 rounded text-xs",
          children: ".vtt"
        }), " subtitle file and get a clean transcript with all timestamps removed."]
      })]
    });
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  var t4;
  if ($[6] === Symbol["for"]("react.memo_cache_sentinel")) {
    t4 = /*#__PURE__*/_jsx("label", {
      className: "block text-sm font-medium text-slate-200",
      children: "VTT file"
    });
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  var t5 = fileName || "Choose a .vtt file";
  var t6;
  if ($[7] !== t5) {
    t6 = /*#__PURE__*/_jsx("span", {
      className: "text-sm text-slate-100",
      children: t5
    });
    $[7] = t5;
    $[8] = t6;
  } else {
    t6 = $[8];
  }
  var t7;
  if ($[9] === Symbol["for"]("react.memo_cache_sentinel")) {
    t7 = /*#__PURE__*/_jsx("span", {
      className: "text-xs text-slate-500",
      children: "Click to browse your computer"
    });
    $[9] = t7;
  } else {
    t7 = $[9];
  }
  var t8;
  if ($[10] !== t6) {
    t8 = /*#__PURE__*/_jsxs("div", {
      className: "flex flex-col",
      children: [t6, t7]
    });
    $[10] = t6;
    $[11] = t8;
  } else {
    t8 = $[11];
  }
  var t10;
  var t9;
  if ($[12] === Symbol["for"]("react.memo_cache_sentinel")) {
    t9 = /*#__PURE__*/_jsx("span", {
      className: "inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-600 text-slate-100",
      children: "Browse"
    });
    t10 = /*#__PURE__*/_jsx("input", {
      type: "file",
      accept: ".vtt",
      className: "hidden",
      onChange: handleFileChange
    });
    $[12] = t10;
    $[13] = t9;
  } else {
    t10 = $[12];
    t9 = $[13];
  }
  var t11;
  if ($[14] !== t8) {
    t11 = /*#__PURE__*/_jsxs("label", {
      className: "flex items-center justify-between gap-3 px-4 py-3 bg-slate-800/60 border border-slate-700 rounded-xl cursor-pointer hover:bg-slate-800 transition",
      children: [t8, t9, t10]
    });
    $[14] = t8;
    $[15] = t11;
  } else {
    t11 = $[15];
  }
  var t12;
  if ($[16] !== error) {
    t12 = error && /*#__PURE__*/_jsx("p", {
      className: "text-xs text-red-400 mt-1",
      children: error
    });
    $[16] = error;
    $[17] = t12;
  } else {
    t12 = $[17];
  }
  var t13;
  if ($[18] !== t11 || $[19] !== t12) {
    t13 = /*#__PURE__*/_jsxs("div", {
      className: "space-y-3",
      children: [t4, t11, t12]
    });
    $[18] = t11;
    $[19] = t12;
    $[20] = t13;
  } else {
    t13 = $[20];
  }
  var t14;
  if ($[21] === Symbol["for"]("react.memo_cache_sentinel")) {
    t14 = /*#__PURE__*/_jsx("label", {
      className: "text-sm font-medium text-slate-200",
      children: "Transcript (TXT)"
    });
    $[21] = t14;
  } else {
    t14 = $[21];
  }
  var t15 = !transcript;
  var t16;
  if ($[22] !== handleDownloadTxt || $[23] !== t15) {
    t16 = /*#__PURE__*/_jsxs("div", {
      className: "flex items-center justify-between",
      children: [t14, /*#__PURE__*/_jsx("button", {
        type: "button",
        onClick: handleDownloadTxt,
        className: "text-xs px-3 py-1.5 rounded-lg border border-emerald-500/70 text-emerald-100 hover:bg-emerald-500/10 disabled:opacity-40 disabled:cursor-not-allowed",
        disabled: t15,
        children: "Download .txt"
      })]
    });
    $[22] = handleDownloadTxt;
    $[23] = t15;
    $[24] = t16;
  } else {
    t16 = $[24];
  }
  var t17;
  if ($[25] === Symbol["for"]("react.memo_cache_sentinel")) {
    t17 = function t17(e_0) {
      return setTranscript(e_0.target.value);
    };
    $[25] = t17;
  } else {
    t17 = $[25];
  }
  var t18;
  if ($[26] !== transcript) {
    t18 = /*#__PURE__*/_jsx("textarea", {
      className: "w-full h-64 bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 font-mono resize-y focus:outline-none focus:ring-1 focus:ring-emerald-500/60",
      value: transcript,
      onChange: t17,
      placeholder: "Your transcript will appear here once you upload a VTT file."
    });
    $[26] = transcript;
    $[27] = t18;
  } else {
    t18 = $[27];
  }
  var t19;
  if ($[28] === Symbol["for"]("react.memo_cache_sentinel")) {
    t19 = /*#__PURE__*/_jsx("p", {
      className: "text-[11px] text-slate-500",
      children: "You can edit the text above before downloading. Timestamps, cue numbers, and the WEBVTT header are removed automatically."
    });
    $[28] = t19;
  } else {
    t19 = $[28];
  }
  var t20;
  if ($[29] !== t16 || $[30] !== t18) {
    t20 = /*#__PURE__*/_jsxs("div", {
      className: "space-y-2",
      children: [t16, t18, t19]
    });
    $[29] = t16;
    $[30] = t18;
    $[31] = t20;
  } else {
    t20 = $[31];
  }
  var t21;
  if ($[32] !== t13 || $[33] !== t20) {
    t21 = /*#__PURE__*/_jsx("div", {
      className: "min-h-screen bg-slate-950 flex items-center justify-center p-4",
      children: /*#__PURE__*/_jsxs("div", {
        className: "w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-6 space-y-4",
        children: [t3, t13, t20]
      })
    });
    $[32] = t13;
    $[33] = t20;
    $[34] = t21;
  } else {
    t21 = $[34];
  }
  return t21;
}