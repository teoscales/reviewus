"use client";

import { useEffect, useMemo, useState } from "react";

type ReviewRow = {
  id: string;
  business_slug: string;
  rating: number;
  comment: string;
  contact: string;
  createdAt: string;
};

type AdminPayload = {
  businessSlug: string;
  scope: string;
  businesses: string[];
  stats: {
    total: number;
    average: number;
    stars: { 1: number; 2: number; 3: number; 4: number; 5: number };
    bad: ReviewRow[];
  };
  reviews: ReviewRow[];
};

export function AdminView() {
  const [authed, setAuthed] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<AdminPayload | null>(null);
  const [filter, setFilter] = useState<string>("all");

  async function refresh() {
    const me = await fetch("/api/admin/login");
    if (!me.ok) {
      setAuthed(false);
      setData(null);
      return;
    }
    setAuthed(true);
    const res = await fetch("/api/admin/reviews");
    if (!res.ok) return;
    setData((await res.json()) as AdminPayload);
  }

  useEffect(() => {
    void refresh();
  }, []);

  useEffect(() => {
    if (!authed) return;
    const id = window.setInterval(() => void refresh(), 30000);
    return () => window.clearInterval(id);
  }, [authed]);

  const visibleReviews = useMemo(() => {
    if (!data) return [];
    if (filter === "all") return data.reviews;
    return data.reviews.filter((review) => review.business_slug.toLowerCase() === filter);
  }, [data, filter]);

  const visibleStats = useMemo(() => {
    if (!data) return null;
    if (filter === "all") return data.stats;
    const stars = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let sum = 0;
    for (const review of visibleReviews) {
      if (review.rating >= 1 && review.rating <= 5) {
        stars[review.rating as 1 | 2 | 3 | 4 | 5] += 1;
        sum += review.rating;
      }
    }
    const total = visibleReviews.length;
    return {
      total,
      average: total ? Math.round((sum / total) * 10) / 10 : 0,
      stars,
      bad: visibleReviews.filter((review) => review.rating <= 3),
    };
  }, [data, filter, visibleReviews]);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    setBusy(false);
    if (!res.ok) {
      setError("Nepodařilo se přihlásit. Zkontrolujte údaje nebo nastavení na serveru.");
      return;
    }
    setPassword("");
    await refresh();
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
    setData(null);
    setFilter("all");
  }

  async function removeReview(id: string) {
    const confirmed = window.confirm(
      "Smazat toto hodnocení? Už se nebude počítat do statistik.",
    );
    if (!confirmed) return;

    const res = await fetch("/api/admin/reviews", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) {
      setError("Hodnocení se nepodařilo smazat");
      return;
    }
    setError("");
    await refresh();
  }

  if (authed && data && visibleStats) {
    const maxStar = Math.max(1, ...Object.values(visibleStats.stars));

    return (
      <div className="ru-admin-shell">
        <span className="ru-admin-orb ru-admin-orb-a" aria-hidden="true" />
        <span className="ru-admin-orb ru-admin-orb-b" aria-hidden="true" />
        <span className="ru-admin-orb ru-admin-orb-c" aria-hidden="true" />

        <main className="ru-admin-panel mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 py-10 text-[#202124]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-[#1a73e8]">ReviewUs</p>
              <h1 className="mt-1 text-[26px] font-normal tracking-tight">Přehled hodnocení</h1>
              <p className="mt-2 max-w-md text-[14px] leading-5 text-[#5f6368]">
                Jedno místo pro hodnocení ze všech firemních stránek — například{" "}
                <span className="text-[#202124]">/hellfight</span>,{" "}
                <span className="text-[#202124]">/podnik</span> i dalších slugů.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void logout()}
              className="rounded-full border border-[#dadce0] bg-white/80 px-3 py-1.5 text-[13px] text-[#5f6368] backdrop-blur transition hover:border-[#1a73e8] hover:text-[#1a73e8]"
            >
              Odhlásit
            </button>
          </div>

          {data.businesses.length > 1 || data.scope === "all" ? (
            <div className="mt-6 flex flex-wrap gap-2">
              <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
                Vše
              </FilterChip>
              {data.businesses.map((slug) => (
                <FilterChip key={slug} active={filter === slug} onClick={() => setFilter(slug)}>
                  /{slug}
                </FilterChip>
              ))}
            </div>
          ) : null}

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat label="Celkem" value={String(visibleStats.total)} />
            <Stat label="Průměr" value={visibleStats.total ? String(visibleStats.average) : "—"} />
            <Stat label="1–3★" value={String(visibleStats.bad.length)} />
          </div>

          <div className="mt-8 space-y-2">
            {([5, 4, 3, 2, 1] as const).map((star) => (
              <div key={star} className="flex items-center gap-3 text-[13px] text-[#5f6368]">
                <span className="w-8">{star}★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#e8eaed]">
                  <div
                    className="h-full rounded-full bg-[#fbbc04] transition-[width] duration-500"
                    style={{ width: `${(visibleStats.stars[star] / maxStar) * 100}%` }}
                  />
                </div>
                <span className="w-8 text-right">{visibleStats.stars[star]}</span>
              </div>
            ))}
          </div>

          <h2 className="mt-10 text-[16px] font-medium">Všechna hodnocení</h2>
          <p className="mt-1 text-[13px] text-[#5f6368]">
            Testovací záznamy můžete smazat — přestanou se počítat do statistik.
          </p>
          {error ? <p className="mt-2 text-[13px] text-[#d93025]">{error}</p> : null}
          {visibleReviews.length === 0 ? (
            <p className="mt-4 text-[14px] text-[#5f6368]">
              Zatím žádná hodnocení. Jakmile někdo ohodnotí stránku podniku, objeví se tady.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {visibleReviews.map((review, index) => (
                <li
                  key={review.id}
                  className="ru-admin-card rounded-2xl border border-[#dadce0] bg-white/90 p-4 shadow-[0_8px_24px_rgba(32,33,36,0.04)] backdrop-blur"
                  style={{ animationDelay: `${0.05 + index * 0.03}s` }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[13px] text-[#5f6368]">
                        {"★".repeat(review.rating)}
                        {"☆".repeat(5 - review.rating)} ·{" "}
                        {new Date(review.createdAt).toLocaleString()}
                      </p>
                      <p className="mt-1 inline-flex rounded-md bg-[#e8f0fe] px-2 py-0.5 text-[12px] font-medium text-[#1a73e8]">
                        /{review.business_slug}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void removeReview(review.id)}
                      className="shrink-0 text-[12px] text-[#5f6368] underline-offset-2 transition hover:text-[#d93025] hover:underline"
                    >
                      Smazat
                    </button>
                  </div>
                  {review.comment ? (
                    <p className="mt-3 text-[15px] leading-6 text-[#202124]">{review.comment}</p>
                  ) : (
                    <p className="mt-3 text-[14px] text-[#80868b]">Bez komentáře</p>
                  )}
                  {review.contact ? (
                    <p className="mt-2 text-[13px] text-[#5f6368]">{review.contact}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="ru-admin-shell flex min-h-full flex-1 flex-col">
      <span className="ru-admin-orb ru-admin-orb-a" aria-hidden="true" />
      <span className="ru-admin-orb ru-admin-orb-b" aria-hidden="true" />
      <span className="ru-admin-orb ru-admin-orb-c" aria-hidden="true" />

      <main className="ru-admin-panel relative z-[1] mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center px-5 py-12">
        <div className="rounded-3xl border border-[#dadce0] bg-white/85 p-7 shadow-[0_20px_60px_rgba(26,115,232,0.08)] backdrop-blur">
          <p className="text-[13px] font-medium text-[#1a73e8]">ReviewUs</p>
          <h1 className="mt-2 text-[26px] font-normal tracking-tight text-[#202124]">
            Správa hodnocení
          </h1>
          <p className="mt-3 text-[14px] leading-6 text-[#5f6368]">
            Společný admin pro všechny firemní stránky na ReviewUs. Po přihlášení uvidíte
            hodnocení z odkazů jako <span className="text-[#202124]">/hellfight</span>,{" "}
            <span className="text-[#202124]">/podnik</span> a dalších — včetně statistik a
            možnosti smazat testovací záznamy.
          </p>

          <form onSubmit={(event) => void login(event)} className="mt-7 space-y-3">
            <label className="block">
              <span className="mb-1 block text-[12px] text-[#5f6368]">Uživatel</span>
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                type="text"
                autoComplete="username"
                className="w-full rounded-xl border border-[#dadce0] bg-white px-3.5 py-2.5 text-[16px] text-[#202124] outline-none transition focus:border-[#1a73e8] focus:shadow-[0_0_0_3px_rgba(26,115,232,0.15)]"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[12px] text-[#5f6368]">Heslo</span>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-[#dadce0] bg-white px-3.5 py-2.5 text-[16px] text-[#202124] outline-none transition focus:border-[#1a73e8] focus:shadow-[0_0_0_3px_rgba(26,115,232,0.15)]"
              />
            </label>
            {error ? <p className="text-[13px] text-[#d93025]">{error}</p> : null}
            <button
              type="submit"
              disabled={busy}
              className="mt-1 w-full rounded-full bg-[#1a73e8] px-5 py-2.5 text-[14px] font-medium text-white shadow-sm transition hover:bg-[#1557b0] disabled:opacity-50"
            >
              {busy ? "Přihlašuji…" : "Přihlásit se"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-[13px] transition ${
        active
          ? "bg-[#1a73e8] text-white shadow-sm"
          : "border border-[#dadce0] bg-white/80 text-[#5f6368] hover:border-[#1a73e8] hover:text-[#1a73e8]"
      }`}
    >
      {children}
    </button>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="ru-admin-card rounded-2xl border border-[#dadce0] bg-white/90 px-4 py-3 text-left shadow-[0_8px_24px_rgba(32,33,36,0.04)] backdrop-blur">
      <p className="text-[12px] text-[#5f6368]">{label}</p>
      <p className="mt-1 text-[22px] text-[#202124]">{value}</p>
    </div>
  );
}
