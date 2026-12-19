import { describe, expect, it } from "vitest";
import { parseGoogleReviewSummary } from "@/lib/google-reviews";

describe("Google review summary", () => {
  it("extracts the rating and total review count", () => {
    expect(parseGoogleReviewSummary({ rating: 4.8, userRatingCount: 27 })).toEqual({
      rating: 4.8,
      reviewCount: 27,
    });
  });

  it("rejects incomplete or invalid Places API responses", () => {
    expect(() => parseGoogleReviewSummary({ rating: 5 })).toThrow(
      "Google Places returned an invalid review summary.",
    );
    expect(() => parseGoogleReviewSummary({ rating: 5.5, userRatingCount: 2 })).toThrow(
      "Google Places returned an invalid review summary.",
    );
  });
});
