import { chessProfile } from "@/components/data/data";

export type ChessRatings = typeof chessProfile.ratings;

const CACHE_KEY = "sm-chess-stats-v1";
const COOLDOWN_KEY = "sm-chess-cooldown-v1";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const FAILURE_COOLDOWN_MS = 30 * 60 * 1000;
const FETCH_TIMEOUT_MS = 2500;

interface CachedRatingsPayload {
  ratings: ChessRatings;
  fetchedAt: number;
}

export function readCachedChessRatings(): { ratings: ChessRatings; isFresh: boolean } {
  if (typeof window === "undefined") {
    return { ratings: chessProfile.ratings, isFresh: false };
  }
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return { ratings: chessProfile.ratings, isFresh: false };
    const parsed = JSON.parse(raw) as CachedRatingsPayload;
    if (!parsed?.ratings || typeof parsed.fetchedAt !== "number") {
      return { ratings: chessProfile.ratings, isFresh: false };
    }
    return {
      ratings: { ...chessProfile.ratings, ...parsed.ratings },
      isFresh: Date.now() - parsed.fetchedAt < CACHE_TTL_MS,
    };
  } catch {
    return { ratings: chessProfile.ratings, isFresh: false };
  }
}

function isInCooldown(): boolean {
  try {
    const raw = window.localStorage.getItem(COOLDOWN_KEY);
    if (!raw) return false;
    return Date.now() < Number(raw);
  } catch {
    return false;
  }
}

function markCooldown(): void {
  try {
    window.localStorage.setItem(COOLDOWN_KEY, String(Date.now() + FAILURE_COOLDOWN_MS));
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
}

/**
 * Fetches live Chess.com stats lazily with localStorage TTL caching, an AbortController
 * timeout, and a silent cooldown fallback so blocked or offline clients never log errors
 * or delay rendering.
 */
export async function fetchChessRatingsSafe(signal?: AbortSignal): Promise<ChessRatings | null> {
  if (typeof window === "undefined") return null;
  if (navigator.webdriver || /HeadlessChrome/i.test(navigator.userAgent) || isInCooldown()) {
    return null;
  }

  const { isFresh, ratings } = readCachedChessRatings();
  if (isFresh) return ratings;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  const forwardAbort = () => controller.abort();
  signal?.addEventListener("abort", forwardAbort, { once: true });

  try {
    const res = await fetch(
      `https://api.chess.com/pub/player/${chessProfile.username.toLowerCase()}/stats`,
      { signal: controller.signal },
    );
    if (!res.ok) {
      markCooldown();
      return null;
    }
    const data = await res.json();
    const next: ChessRatings = {
      rapid: data.chess_rapid?.last?.rating ?? ratings.rapid,
      rapidBest: data.chess_rapid?.best?.rating ?? ratings.rapidBest,
      blitz: data.chess_blitz?.last?.rating ?? ratings.blitz,
      bullet: data.chess_bullet?.last?.rating ?? ratings.bullet,
      daily: data.chess_daily?.last?.rating ?? ratings.daily,
      tacticsBest: data.tactics?.highest?.rating ?? ratings.tacticsBest,
    };
    try {
      window.localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ ratings: next, fetchedAt: Date.now() } satisfies CachedRatingsPayload),
      );
    } catch {
      // Ignore storage restrictions
    }
    return next;
  } catch {
    markCooldown();
    return null;
  } finally {
    window.clearTimeout(timer);
    signal?.removeEventListener("abort", forwardAbort);
  }
}
