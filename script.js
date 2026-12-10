(function () {
  "use strict";

  const TITLES = {
    both: "Shahidul Islam（晏桁） — Bilingual CV / 个人简历",
    en: "Shahidul Islam — Executive CV",
    zh: "晏桁 (Shahidul Islam) — 个人简历"
  };

  let copyTimer = null;

  function setMode(mode) {
    const validMode = mode === "en" || mode === "zh" ? mode : "both";
    document.body.className = "mode-" + validMode;
    document.documentElement.lang = validMode === "zh" ? "zh-CN" : "en";
    document.title = TITLES[validMode];

    const downloadBtn = document.getElementById("btn-download");
    if (downloadBtn) {
      const label = validMode === "zh" ? "下载 PDF" : "Download PDF";
      downloadBtn.setAttribute("aria-label", label);
      downloadBtn.setAttribute("title", label);
    }

    const buttons = {
      both: document.getElementById("btn-both"),
      en: document.getElementById("btn-en"),
      zh: document.getElementById("btn-zh")
    };

    Object.keys(buttons).forEach(function (key) {
      if (buttons[key]) {
        buttons[key].classList.toggle("active", key === validMode);
      }
    });
  }

  function fallbackCopyText(text, onSuccess) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      if (document.execCommand("copy")) {
        onSuccess();
      }
    } finally {
      document.body.removeChild(textarea);
    }
  }

  function copyWeChat() {
    const wechatId = "SIRONYBD";
    const feedback = document.getElementById("wechat-copy-feedback");
    const copyIcon = document.getElementById("wechat-copy-icon");

    function showCopiedState() {
      if (!feedback || !copyIcon) return;
      if (copyTimer) {
        clearTimeout(copyTimer);
      }
      copyIcon.setAttribute("hidden", "");
      feedback.removeAttribute("hidden");
      copyTimer = setTimeout(function () {
        feedback.setAttribute("hidden", "");
        copyIcon.removeAttribute("hidden");
      }, 1800);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(wechatId).then(showCopiedState).catch(function () {
        fallbackCopyText(wechatId, showCopiedState);
      });
    } else {
      fallbackCopyText(wechatId, showCopiedState);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const btnBoth = document.getElementById("btn-both");
    const btnEn = document.getElementById("btn-en");
    const btnZh = document.getElementById("btn-zh");
    const btnDownload = document.getElementById("btn-download");
    const btnWeChat = document.getElementById("wechat-copy-btn");

    if (btnBoth) btnBoth.addEventListener("click", function () { setMode("both"); });
    if (btnEn) btnEn.addEventListener("click", function () { setMode("en"); });
    if (btnZh) btnZh.addEventListener("click", function () { setMode("zh"); });
    if (btnDownload) btnDownload.addEventListener("click", function () { window.print(); });
    if (btnWeChat) btnWeChat.addEventListener("click", copyWeChat);
  });
})();
