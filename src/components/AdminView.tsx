"use client";

import { useEffect, useState } from "react";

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
      setError("Nepodařilo se přihlásit");
      return;
    }
    setPassword("");
    await refresh();
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
    setData(null);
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

  if (authed && data) {
    const maxStar = Math.max(1, ...Object.values(data.stats.stars));
    const title =
      data.businessSlug === "hellfight" ? "HELL FIGHT" : data.businessSlug.toUpperCase();

    return (
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 py-10 text-[#f5f5f5]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[13px] text-[#a3a3a3]">Admin</p>
            <h1 className="mt-1 text-[22px] font-normal">{title} · hodnocení</h1>
          </div>
          <button
            type="button"
            onClick={() => void logout()}
            className="text-[13px] text-[#a3a3a3] hover:text-white"
          >
            Odhlásit
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Celkem" value={String(data.stats.total)} />
          <Stat label="Průměr" value={data.stats.total ? String(data.stats.average) : "—"} />
          <Stat label="1–3★" value={String(data.stats.bad.length)} />
        </div>

        <div className="mt-8 space-y-2">
          {([5, 4, 3, 2, 1] as const).map((star) => (
            <div key={star} className="flex items-center gap-3 text-[13px] text-[#a3a3a3]">
              <span className="w-8">{star}★</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#2a2a2a]">
                <div
                  className="h-full rounded-full bg-[#e10600]"
                  style={{ width: `${(data.stats.stars[star] / maxStar) * 100}%` }}
                />
              </div>
              <span className="w-8 text-right">{data.stats.stars[star]}</span>
            </div>
          ))}
        </div>

        <h2 className="mt-10 text-[16px] font-medium">Všechna hodnocení</h2>
        {data.reviews.length === 0 ? (
          <p className="mt-3 text-[14px] text-[#a3a3a3]">Zatím žádná. Seznam se obnovuje živě.</p>
        ) : (
          {error ? <p className="mt-2 text-[13px] text-[#f87171]">{error}</p> : null}
          <ul className="mt-4 space-y-3">
            {data.reviews.map((review) => (
              <li key={review.id} className="rounded-xl border border-[#2a2a2a] bg-[#121212] p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[13px] text-[#a3a3a3]">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)} ·{" "}
                    {new Date(review.createdAt).toLocaleString()}
                  </p>
                  <button
                    type="button"
                    onClick={() => void removeReview(review.id)}
                    className="shrink-0 text-[12px] text-[#a3a3a3] underline-offset-2 hover:text-[#f87171] hover:underline"
                  >
                    Smazat
                  </button>
                </div>
                {review.comment ? (
                  <p className="mt-2 text-[15px] leading-6 text-[#f5f5f5]">{review.comment}</p>
                ) : (
                  <p className="mt-2 text-[14px] text-[#737373]">Bez komentáře</p>
                )}
                {review.contact ? (
                  <p className="mt-2 text-[13px] text-[#a3a3a3]">{review.contact}</p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-full w-full max-w-[420px] flex-1 flex-col justify-center px-5 py-10">
      <p className="text-[13px] text-[#a3a3a3]">ReviewUs Admin</p>
      <h1 className="mt-2 text-[22px] font-normal text-[#f5f5f5]">Přihlášení</h1>
      <p className="mt-2 text-[14px] leading-5 text-[#a3a3a3]">
        Přehled hodnocení Hell Fight.
      </p>

      <form onSubmit={(event) => void login(event)} className="mt-8 space-y-3">
        <label className="block">
          <span className="mb-1 block text-[12px] text-[#a3a3a3]">Uživatel</span>
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            type="text"
            autoComplete="username"
            className="w-full rounded-lg border border-[#2a2a2a] bg-[#121212] px-3.5 py-2.5 text-[16px] text-[#f5f5f5] outline-none focus:border-[#e10600]"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-[12px] text-[#a3a3a3]">Heslo</span>
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            autoComplete="current-password"
            className="w-full rounded-lg border border-[#2a2a2a] bg-[#121212] px-3.5 py-2.5 text-[16px] text-[#f5f5f5] outline-none focus:border-[#e10600]"
          />
        </label>
        {error ? <p className="text-[13px] text-[#f87171]">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="rounded-full bg-[#e10600] px-5 py-2 text-[14px] font-medium text-white disabled:opacity-50"
        >
          {busy ? "…" : "Přihlásit"}
        </button>
      </form>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#2a2a2a] bg-[#121212] px-4 py-3 text-left">
      <p className="text-[12px] text-[#a3a3a3]">{label}</p>
      <p className="mt-1 text-[22px] text-[#f5f5f5]">{value}</p>
    </div>
  );
}
