(() => {
  const LANG_KEY = "reviewus-portfolio-language";
  const supported = new Set(["en", "cs", "sk", "de"]);
  const languageNames = {
    en: "English",
    cs: "Čeština",
    sk: "Slovenčina",
    de: "Deutsch",
    auto: "Auto",
  };

  function detectLanguage() {
    for (const candidate of navigator.languages?.length ? navigator.languages : [navigator.language]) {
      const lang = candidate.toLowerCase().split("-")[0];
      if (supported.has(lang)) return lang;
    }
    return "en";
  }

  function getChoice() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "auto" || (saved && supported.has(saved))) return saved;
    } catch {
      // Continue with the browser's preferred language if storage is unavailable.
    }
    return "auto";
  }

  function applyLanguage(choice) {
    const language = choice === "auto" ? detectLanguage() : choice;
    const select = document.querySelector(".goog-te-combo");
    if (!select) return false;

    if (language === "en") {
      select.value = "";
      select.dispatchEvent(new Event("change"));
      document.documentElement.lang = "en";
      return true;
    }

    select.value = language;
    select.dispatchEvent(new Event("change"));
    document.documentElement.lang = language;
    return true;
  }

  function addLanguagePicker() {
    const nav = document.getElementById("nav");
    if (!nav || document.getElementById("portfolio-language-picker")) return;

    const wrapper = document.createElement("label");
    wrapper.id = "portfolio-language-picker";
    wrapper.setAttribute("data-gt-ignore", "true");
    wrapper.setAttribute("aria-label", "Language");
    wrapper.style.cssText = "display:flex;align-items:center;gap:6px;color:#c9cad3;font:13px system-ui,sans-serif;";

    const select = document.createElement("select");
    select.setAttribute("aria-label", "Language / Jazyk / Sprache");
    select.style.cssText = "min-height:40px;padding:0 10px;border:1px solid #3a3e55;border-radius:8px;background:#101219;color:#f2f1ee;font:inherit;";
    for (const code of ["auto", "en", "cs", "sk", "de"]) {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = languageNames[code];
      select.append(option);
    }

    select.value = getChoice();
    select.addEventListener("change", () => {
      const choice = select.value;
      try {
        localStorage.setItem(LANG_KEY, choice);
      } catch {
        // The current selection still applies for this visit.
      }
      let attempts = 0;
      const retry = () => {
        if (applyLanguage(choice) || attempts++ > 40) return;
        window.setTimeout(retry, 250);
      };
      retry();
    });

    wrapper.append(select);
    nav.insertBefore(wrapper, nav.querySelector(".btn"));

    const choice = getChoice();
    if (choice !== "auto" || detectLanguage() !== "en") {
      let attempts = 0;
      const retry = () => {
        if (applyLanguage(choice) || attempts++ > 40) return;
        window.setTimeout(retry, 250);
      };
      retry();
    }
  }

  window.googleTranslateElementInit = () => {
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "en",
        includedLanguages: "cs,sk,de",
        autoDisplay: false,
      },
      "google_translate_element",
    );
  };

  function loadTranslator() {
    if (document.getElementById("google_translate_element")) return;
    const hidden = document.createElement("div");
    hidden.id = "google_translate_element";
    hidden.hidden = true;
    document.body.append(hidden);

    const script = document.createElement("script");
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.head.append(script);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      addLanguagePicker();
      loadTranslator();
    }, { once: true });
  } else {
    addLanguagePicker();
    loadTranslator();
  }
})();
