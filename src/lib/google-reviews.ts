import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";

export const googleReviewsUrl = "https://maps.app.goo.gl/ebTbLm1snRoTpaaD9";
const googlePlaceId = "ChIJbZqp5UE506ERwxj-XugZ5iI";

export type GoogleReviewSummary = {
  rating: number;
  reviewCount: number;
};

export function parseGoogleReviewSummary(payload: unknown): GoogleReviewSummary {
  if (typeof payload !== "object" || payload === null) {
    throw new Error("Google Places returned an invalid review summary.");
  }

  const { rating, userRatingCount } = payload as Record<string, unknown>;
  if (
    typeof rating !== "number" ||
    !Number.isFinite(rating) ||
    rating < 0 ||
    rating > 5 ||
    typeof userRatingCount !== "number" ||
    !Number.isSafeInteger(userRatingCount) ||
    userRatingCount < 0
  ) {
    throw new Error("Google Places returned an invalid review summary.");
  }

  return { rating, reviewCount: userRatingCount };
}

export function getGooglePlacesErrorMessage(payload: unknown): string | undefined {
  if (typeof payload !== "object" || payload === null || !("error" in payload)) {
    return undefined;
  }

  const error = payload.error;
  if (typeof error !== "object" || error === null || !("message" in error)) {
    return undefined;
  }

  return typeof error.message === "string" ? error.message : undefined;
}

export const getGoogleReviewSummary = createServerFn({ method: "GET" }).handler(async () => {
  const apiKey = process.env["GOOGLE_PLACES_API_KEY"];

  if (!apiKey) {
    console.error("Google Places configuration is missing GOOGLE_PLACES_API_KEY.");
    throw new Error("La valoración de Google no está disponible en este momento.");
  }

  const response = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(googlePlaceId)}`,
    {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount",
      },
      signal: AbortSignal.timeout(8000),
    },
  );

  const payload: unknown = await response.json();
  if (!response.ok) {
    const reason = getGooglePlacesErrorMessage(payload) ?? response.statusText;
    console.error(`Google Places request failed with status ${response.status}: ${reason}`);
    throw new Error("La valoración de Google no está disponible en este momento.");
  }

  const summary = parseGoogleReviewSummary(payload);
  setResponseHeader(
    "cache-control",
    "public, max-age=300, s-maxage=21600, stale-while-revalidate=86400",
  );
  return summary;
});
