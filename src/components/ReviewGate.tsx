"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Step = "rate" | "thanks" | "form" | "sent";
type Language = "en" | "cs" | "sk" | "de";
type LanguageChoice = Language | "auto";

const LANGUAGE_KEY = "reviewus-language";

const translations = {
  en: {
    language: "Language",
    auto: "Auto (device)",
    english: "English",
    czech: "Čeština",
    slovak: "Slovenčina",
    german: "Deutsch",
    rateAndReview: "Rate and review",
    thanks: "Thanks for the review",
    posted: "Your review was posted",
    redirect: "Taking you to Google to share it publicly.",
    ratingMeansALot: "Your rating means a lot.",
    thanksForSharing: "Thanks for sharing your experience.",
    rateExperience: "Rate your experience",
    stars: ["", "Hated it", "Disliked it", "It was OK", "Liked it", "Loved it"],
    star: "star",
    starsPlural: "stars",
    shareExperience: "Share more about your experience at this place",
    whatWasItLike: "What was it like?",
    emailOrPhone: "Email or phone",
    optional: "(optional)",
    optionalPlaceholder: "Optional",
    shareDetails: "Share a few details about your visit.",
    postError: "Could not post your review. Try again.",
    posting: "Posting…",
    post: "Post",
  },
  cs: {
    language: "Jazyk",
    auto: "Automaticky (zařízení)",
    english: "English",
    czech: "Čeština",
    slovak: "Slovenčina",
    german: "Deutsch",
    rateAndReview: "Ohodnoťte a napište recenzi",
    thanks: "Děkujeme za recenzi",
    posted: "Vaše recenze byla odeslána",
    redirect: "Přesměrováváme vás na Google, kde můžete recenzi zveřejnit.",
    ratingMeansALot: "Vaše hodnocení pro nás hodně znamená.",
    thanksForSharing: "Děkujeme, že jste se podělili o svou zkušenost.",
    rateExperience: "Ohodnoťte svou zkušenost",
    stars: ["", "Velmi špatné", "Špatné", "Ušlo to", "Dobré", "Vynikající"],
    star: "hvězdička",
    starsPlural: "hvězdiček",
    shareExperience: "Napište více o své zkušenosti s tímto místem",
    whatWasItLike: "Jaké to bylo?",
    emailOrPhone: "E-mail nebo telefon",
    optional: "(nepovinné)",
    optionalPlaceholder: "Nepovinné",
    shareDetails: "Napište prosím několik podrobností o své návštěvě.",
    postError: "Recenzi se nepodařilo odeslat. Zkuste to znovu.",
    posting: "Odesílání…",
    post: "Odeslat",
  },
  sk: {
    language: "Jazyk",
    auto: "Automaticky (zariadenie)",
    english: "English",
    czech: "Čeština",
    slovak: "Slovenčina",
    german: "Deutsch",
    rateAndReview: "Ohodnoťte a napíšte recenziu",
    thanks: "Ďakujeme za recenziu",
    posted: "Vaša recenzia bola odoslaná",
    redirect: "Presmerúvame vás na Google, kde môžete recenziu zverejniť.",
    ratingMeansALot: "Vaše hodnotenie pre nás veľa znamená.",
    thanksForSharing: "Ďakujeme, že ste sa podelili o svoju skúsenosť.",
    rateExperience: "Ohodnoťte svoju skúsenosť",
    stars: ["", "Veľmi zlé", "Zlé", "Ušlo to", "Dobré", "Vynikajúce"],
    star: "hviezdička",
    starsPlural: "hviezdičiek",
    shareExperience: "Napíšte viac o svojej skúsenosti s týmto miestom",
    whatWasItLike: "Aké to bolo?",
    emailOrPhone: "E-mail alebo telefón",
    optional: "(nepovinné)",
    optionalPlaceholder: "Nepovinné",
    shareDetails: "Napíšte, prosím, niekoľko podrobností o svojej návšteve.",
    postError: "Recenziu sa nepodarilo odoslať. Skúste to znova.",
    posting: "Odosielanie…",
    post: "Odoslať",
  },
  de: {
    language: "Sprache",
    auto: "Automatisch (Gerät)",
    english: "English",
    czech: "Čeština",
    slovak: "Slovenčina",
    german: "Deutsch",
    rateAndReview: "Bewerten und Rezension schreiben",
    thanks: "Vielen Dank für Ihre Bewertung",
    posted: "Ihre Rezension wurde veröffentlicht",
    redirect: "Sie werden zu Google weitergeleitet, um Ihre Rezension öffentlich zu teilen.",
    ratingMeansALot: "Ihre Bewertung bedeutet uns viel.",
    thanksForSharing: "Vielen Dank, dass Sie Ihre Erfahrung mit uns teilen.",
    rateExperience: "Bewerten Sie Ihre Erfahrung",
    stars: ["", "Sehr schlecht", "Schlecht", "In Ordnung", "Gut", "Ausgezeichnet"],
    star: "Stern",
    starsPlural: "Sterne",
    shareExperience: "Teilen Sie weitere Details zu Ihrem Besuch",
    whatWasItLike: "Wie war es?",
    emailOrPhone: "E-Mail oder Telefonnummer",
    optional: "(optional)",
    optionalPlaceholder: "Optional",
    shareDetails: "Bitte erzählen Sie uns ein wenig mehr über Ihren Besuch.",
    postError: "Ihre Rezension konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
    posting: "Wird gesendet…",
    post: "Senden",
  },
} as const;

function detectLanguage(): Language {
  if (typeof navigator === "undefined") return "en";
  for (const candidate of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const language = candidate.toLowerCase().split("-")[0];
    if (language === "cs" || language === "sk" || language === "de") return language;
  }
  return "en";
}

export function ReviewGate({
  slug,
  businessName,
  googleReviewLink,
}: {
  slug: string;
  businessName: string;
  googleReviewLink: string;
}) {
  const [language, setLanguage] = useState<Language>("en");
  const [languageChoice, setLanguageChoice] = useState<LanguageChoice>("auto");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [step, setStep] = useState<Step>("rate");
  const [comment, setComment] = useState("");
  const [contact, setContact] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(LANGUAGE_KEY);
    } catch {
      // Storage may be disabled; browser language detection still works.
    }

    if (saved && saved in translations) {
      setLanguageChoice(saved as Language);
      setLanguage(saved as Language);
    } else {
      setLanguageChoice("auto");
      setLanguage(detectLanguage());
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(choice: LanguageChoice) {
    setLanguageChoice(choice);
    setLanguage(choice === "auto" ? detectLanguage() : choice);
    try {
      if (choice === "auto") window.localStorage.removeItem(LANGUAGE_KEY);
      else window.localStorage.setItem(LANGUAGE_KEY, choice);
    } catch {
      // The selected language still applies for this page view.
    }
  }

  const text = translations[language];

  function pick(value: number) {
    setRating(value);
    setError("");
    if (value >= 4) {
      setStep("thanks");
      void fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ business_slug: slug, rating: value }),
      });
    } else setStep("form");
  }

  useEffect(() => {
    if (step !== "thanks") return;
    if (!googleReviewLink) return;
    const id = window.setTimeout(() => {
      window.location.assign(googleReviewLink);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [step, googleReviewLink]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rating < 1 || rating > 3) return;
    const trimmedComment = comment.trim();
    if (!trimmedComment) {
      setError(text.shareDetails);
      return;
    }

    setBusy(true);
    setError("");
    const payload = {
      business_slug: slug,
      rating,
      comment: trimmedComment.slice(0, 2000),
      contact: contact.trim().slice(0, 200) || null,
    };

    try {
      const notify = await fetch("/api/notify-owner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!notify.ok) {
        setError(text.postError);
        return;
      }

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      if (supabaseUrl) {
        await supabase.from("reviews").insert(payload);
      }

      setStep("sent");
    } catch {
      setError(text.postError);
    } finally {
      setBusy(false);
    }
  }

  const shown = hover || rating;
  const initial = (businessName.trim().charAt(0) || "?").toUpperCase();

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center px-5 py-10">
      <div className="mb-5 flex justify-end">
        <label className="flex items-center gap-2 text-[12px] text-[#5f6368]">
          <span>{text.language}</span>
          <select
            value={languageChoice}
            onChange={(event) => changeLanguage(event.target.value as LanguageChoice)}
            className="rounded-md border border-[#dadce0] bg-white px-2 py-1.5 text-[13px] text-[#202124] outline-none focus:border-[#1a73e8]"
          >
            <option value="auto">{text.auto}</option>
            <option value="en">{text.english}</option>
            <option value="cs">{text.czech}</option>
            <option value="sk">{text.slovak}</option>
            <option value="de">{text.german}</option>
          </select>
        </label>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8f0fe] text-lg font-medium text-[#1a73e8]">
          {initial}
        </div>
        <div className="min-w-0">
          <p className="truncate text-[16px] font-medium leading-5 text-[#202124]">{businessName}</p>
          <p className="mt-0.5 text-[13px] text-[#5f6368]">{text.rateAndReview}</p>
        </div>
      </div>

      {step === "thanks" || step === "sent" ? (
        <div className="mt-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center">
            <StarIcon filled className="h-12 w-12" />
          </div>
          <h1 className="mt-4 text-[22px] font-normal leading-7 text-[#202124]">
            {step === "thanks" ? text.thanks : text.posted}
          </h1>
          <p className="mt-2 text-[14px] leading-5 text-[#5f6368]">
            {step === "thanks"
              ? googleReviewLink
                ? text.redirect
                : text.ratingMeansALot
              : text.thanksForSharing}
          </p>
        </div>
      ) : (
        <>
          <h1 className="mt-8 text-[22px] font-normal leading-7 text-[#202124]">
            {text.rateExperience}
          </h1>

          <div className="mt-5 flex justify-center gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((value) => {
              const filled = shown >= value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-label={`${value} ${value === 1 ? text.star : text.starsPlural}`}
                  aria-pressed={rating === value}
                  onMouseEnter={() => setHover(value)}
                  onFocus={() => setHover(value)}
                  onBlur={() => setHover(0)}
                  onClick={() => pick(value)}
                  className="flex h-12 w-12 items-center justify-center rounded-full transition-transform active:scale-90 sm:h-14 sm:w-14"
                >
                  <StarIcon filled={filled} className="h-10 w-10 sm:h-11 sm:w-11" />
                </button>
              );
            })}
          </div>
          <p className="mt-1 h-5 text-center text-[13px] text-[#5f6368]">
            {shown ? text.stars[shown] : ""}
          </p>
        </>
      )}

      {step === "form" ? (
        <form onSubmit={(event) => void submit(event)} className="mt-6 space-y-4">
          <label className="block text-[13px] font-medium text-[#5f6368]">
            {text.shareExperience}
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value.slice(0, 2000))}
              required
              rows={4}
              placeholder={text.whatWasItLike}
              className="mt-2 w-full resize-none rounded-lg border border-[#dadce0] bg-white px-3.5 py-3 text-[16px] text-[#202124] outline-none placeholder:text-[#80868b] focus:border-[#1a73e8] focus:shadow-[inset_0_0_0_1px_#1a73e8]"
            />
          </label>
          <label className="block text-[13px] font-medium text-[#5f6368]">
            {text.emailOrPhone} <span className="font-normal">{text.optional}</span>
            <input
              value={contact}
              onChange={(event) => setContact(event.target.value.slice(0, 200))}
              type="text"
              inputMode="email"
              autoComplete="off"
              placeholder={text.optionalPlaceholder}
              className="mt-2 w-full rounded-lg border border-[#dadce0] bg-white px-3.5 py-3 text-[16px] text-[#202124] outline-none placeholder:text-[#80868b] focus:border-[#1a73e8] focus:shadow-[inset_0_0_0_1px_#1a73e8]"
            />
          </label>
          {error ? <p className="text-[13px] text-[#d93025]">{error}</p> : null}
          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-[#1a73e8] px-6 py-2 text-[14px] font-medium text-white shadow-sm transition hover:bg-[#1557b0] hover:shadow disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? text.posting : text.post}
            </button>
          </div>
        </form>
      ) : null}
    </main>
  );
}

function StarIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className ?? ""} ${filled ? "fill-[#fbbc04]" : "fill-[#dadce0]"}`}
    >
      <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}
