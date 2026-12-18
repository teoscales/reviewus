"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { BusinessCopy, BusinessTheme, SocialLink } from "@/lib/businesses";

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
    thanks: "Thank you for your rating!",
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
    thanks: "Děkujeme za vaše hodnocení!",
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
    thanks: "Ďakujeme za vaše hodnotenie!",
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
    thanks: "Vielen Dank für Ihre Bewertung!",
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

const defaultTheme: BusinessTheme = {
  mode: "light",
  background: "#ffffff",
  foreground: "#202124",
  muted: "#5f6368",
  accent: "#1a73e8",
  accentText: "#1a73e8",
  surface: "#ffffff",
  border: "#dadce0",
  star: "#fbbc04",
  starEmpty: "#dadce0",
  buttonBg: "#1a73e8",
  buttonText: "#ffffff",
};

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
  tagline,
  logoSrc,
  logoFallbackSrc,
  googleReviewLink,
  socialLinks,
  theme,
  copy,
}: {
  slug: string;
  businessName: string;
  tagline?: string;
  logoSrc?: string;
  logoFallbackSrc?: string;
  googleReviewLink?: string;
  socialLinks?: SocialLink[];
  theme?: BusinessTheme;
  copy?: Partial<Record<Language, BusinessCopy>>;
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
  const [logoFailed, setLogoFailed] = useState(false);

  const colors = theme ?? defaultTheme;
  const showGoogleRedirect = Boolean(googleReviewLink);
  const links = socialLinks ?? [];
  const activeLogoSrc = logoFailed ? logoFallbackSrc : logoSrc || logoFallbackSrc;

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

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--ru-bg", colors.background);
    root.style.setProperty("--ru-fg", colors.foreground);
    root.style.setProperty("--ru-muted", colors.muted);
    root.style.setProperty("--ru-accent", colors.accent);
    root.style.setProperty("--ru-border", colors.border);
    root.style.setProperty("--ru-surface", colors.surface);
    document.body.style.background = colors.background;
    document.body.style.color = colors.foreground;
    return () => {
      document.body.style.background = "";
      document.body.style.color = "";
    };
  }, [colors]);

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

  const text = { ...translations[language], ...(copy?.[language] ?? {}) };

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
    if (!showGoogleRedirect || !googleReviewLink) return;
    const id = window.setTimeout(() => {
      window.location.assign(googleReviewLink);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [step, showGoogleRedirect, googleReviewLink]);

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
  const thankYouStep = step === "thanks" || step === "sent";

  return (
    <main
      className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center px-5 py-10"
      style={{ background: colors.background, color: colors.foreground }}
    >
      <div className="mb-5 flex justify-end">
        <label className="flex items-center gap-2 text-[12px]" style={{ color: colors.muted }}>
          <span>{text.language}</span>
          <select
            value={languageChoice}
            onChange={(event) => changeLanguage(event.target.value as LanguageChoice)}
            className="rounded-md border px-2 py-1.5 text-[13px] outline-none"
            style={{
              borderColor: colors.border,
              background: colors.surface,
              color: colors.foreground,
            }}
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
        {activeLogoSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={activeLogoSrc}
            alt={`${businessName} logo`}
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full object-contain"
            onError={() => {
              if (!logoFailed && logoSrc && logoFallbackSrc && activeLogoSrc === logoSrc) {
                setLogoFailed(true);
              }
            }}
          />
        ) : (
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-medium"
            style={{ background: colors.surface, color: colors.accentText, border: `1px solid ${colors.border}` }}
          >
            {initial}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-[16px] font-medium leading-5" style={{ color: colors.foreground }}>
            {businessName}
          </p>
          <p className="mt-0.5 text-[13px]" style={{ color: colors.muted }}>
            {tagline || text.rateAndReview}
          </p>
        </div>
      </div>

      {thankYouStep ? (
        <div
          className="ru-thanks-stage mt-10 text-center"
          style={{ ["--ru-thanks-accent" as string]: colors.star }}
        >
          <div className="ru-thanks-burst" aria-hidden="true">
            <span className="ru-thanks-ring" />
            <span className="ru-thanks-ring" />
            <span className="ru-thanks-ring" />
            {THANKS_SPARKS.map((spark) => (
              <span
                key={spark.id}
                className="ru-thanks-spark"
                style={{
                  ["--ru-spark-x" as string]: spark.x,
                  ["--ru-spark-y" as string]: spark.y,
                  animationDelay: spark.delay,
                  background: spark.useAccent ? colors.accent : colors.star,
                }}
              />
            ))}
          </div>
          <div className="ru-thanks-star mx-auto flex h-14 w-14 items-center justify-center">
            <StarIcon filled className="h-12 w-12" filledColor={colors.star} emptyColor={colors.starEmpty} />
          </div>
          <h1
            className="ru-thanks-title mt-4 text-[22px] font-normal leading-7"
            style={{ color: colors.foreground }}
          >
            {step === "thanks" ? text.thanks : showGoogleRedirect ? text.posted : text.thanks}
          </h1>
          {step === "thanks" && showGoogleRedirect ? (
            <p className="mt-2 text-[14px] leading-5" style={{ color: colors.muted }}>
              {text.redirect}
            </p>
          ) : null}
          <div className="ru-thanks-social">
            <SocialLinks links={links} colors={colors} />
          </div>
        </div>
      ) : (
        <>
          <h1 className="mt-8 text-[22px] font-normal leading-7" style={{ color: colors.foreground }}>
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
                  <StarIcon
                    filled={filled}
                    className="h-10 w-10 sm:h-11 sm:w-11"
                    filledColor={colors.star}
                    emptyColor={colors.starEmpty}
                  />
                </button>
              );
            })}
          </div>
          <p className="mt-1 h-5 text-center text-[13px]" style={{ color: colors.muted }}>
            {shown ? text.stars[shown] : ""}
          </p>
          <SocialLinks links={links} colors={colors} />
        </>
      )}

      {step === "form" ? (
        <form onSubmit={(event) => void submit(event)} className="mt-6 space-y-4">
          <label className="block text-[13px] font-medium" style={{ color: colors.muted }}>
            {text.shareExperience}
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value.slice(0, 2000))}
              required
              rows={4}
              placeholder={text.whatWasItLike}
              className="mt-2 w-full resize-none rounded-lg border px-3.5 py-3 text-[16px] outline-none"
              style={{
                borderColor: colors.border,
                background: colors.surface,
                color: colors.foreground,
              }}
            />
          </label>
          <label className="block text-[13px] font-medium" style={{ color: colors.muted }}>
            {text.emailOrPhone} <span className="font-normal">{text.optional}</span>
            <input
              value={contact}
              onChange={(event) => setContact(event.target.value.slice(0, 200))}
              type="text"
              inputMode="email"
              autoComplete="off"
              placeholder={text.optionalPlaceholder}
              className="mt-2 w-full rounded-lg border px-3.5 py-3 text-[16px] outline-none"
              style={{
                borderColor: colors.border,
                background: colors.surface,
                color: colors.foreground,
              }}
            />
          </label>
          {error ? (
            <p className="text-[13px]" style={{ color: "#d93025" }}>
              {error}
            </p>
          ) : null}
          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={busy}
              className="rounded-full px-6 py-2 text-[14px] font-medium shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ background: colors.buttonBg, color: colors.buttonText }}
            >
              {busy ? text.posting : text.post}
            </button>
          </div>
        </form>
      ) : null}
    </main>
  );
}

const THANKS_SPARKS = [
  { id: "n", x: "0px", y: "-42px", delay: "0.05s", useAccent: false },
  { id: "ne", x: "34px", y: "-28px", delay: "0.1s", useAccent: true },
  { id: "e", x: "44px", y: "0px", delay: "0.14s", useAccent: false },
  { id: "se", x: "30px", y: "32px", delay: "0.18s", useAccent: true },
  { id: "s", x: "0px", y: "44px", delay: "0.08s", useAccent: false },
  { id: "sw", x: "-32px", y: "30px", delay: "0.16s", useAccent: true },
  { id: "w", x: "-44px", y: "0px", delay: "0.12s", useAccent: false },
  { id: "nw", x: "-30px", y: "-30px", delay: "0.2s", useAccent: true },
] as const;

function SocialLinks({ links, colors }: { links: SocialLink[]; colors: BusinessTheme }) {
  if (!links.length) return null;
  return (
    <nav
      aria-label="Social links"
      className="mt-8 flex flex-wrap justify-center gap-2"
    >
      {links.map((link) => (
        <a
          key={link.href + link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border px-3 py-2 text-[13px] font-medium transition hover:opacity-90 active:scale-[0.98]"
          style={{
            borderColor: colors.border,
            color: colors.accentText,
            background: colors.surface,
          }}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

function StarIcon({
  filled,
  className,
  filledColor,
  emptyColor,
}: {
  filled: boolean;
  className?: string;
  filledColor: string;
  emptyColor: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className ?? ""}
      style={{ fill: filled ? filledColor : emptyColor }}
    >
      <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}
