import { describe, expect, it } from "vitest";
import {
  canPassWindGate,
  placeBridgePiece,
  removeBridgePiece,
  WIND_PASS_TOLERANCE,
  WIND_ROUTE_TARGETS,
} from "./gameplayRules";

describe("stage two and three gameplay rules", () => {
  it("keeps both wind choices at four gates with equal pass tolerance", () => {
    expect(WIND_ROUTE_TARGETS.watch).toHaveLength(4);
    expect(WIND_ROUTE_TARGETS.gust).toHaveLength(4);
    expect(WIND_PASS_TOLERANCE).toBe(18);
    expect(canPassWindGate(60, 42)).toBe(true);
    expect(canPassWindGate(61, 42)).toBe(false);
  });

  it("places each bridge piece once without changing the original slots", () => {
    const empty = Array<string | null>(5).fill(null);
    const placed = placeBridgePiece(empty, "piece-a", 2);

    expect(placed).toEqual([null, null, "piece-a", null, null]);
    expect(empty).toEqual([null, null, null, null, null]);
    expect(placeBridgePiece(placed!, "piece-b", 2)).toBeNull();
    expect(placeBridgePiece(placed!, "piece-a", 1)).toBeNull();
  });

  it("returns a bridge piece to inventory when its slot is tapped", () => {
    expect(removeBridgePiece([null, "piece-b", null], 1)).toEqual([null, null, null]);
    expect(removeBridgePiece([null, null], 1)).toBeNull();
  });
});
