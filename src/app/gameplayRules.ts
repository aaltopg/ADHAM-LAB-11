export type WindRoute = "watch" | "gust";
export type BridgeApproach = "wide-base" | "side-brace";
export type BridgeSlots = Array<string | null>;

export const WIND_ROUTE_TARGETS: Record<WindRoute, number[]> = {
  watch: [42, 60, 38, 55],
  gust: [38, 60, 42, 55],
};
export const WIND_PASS_TOLERANCE = 18;

export function canPassWindGate(playerHeight: number, targetHeight: number): boolean {
  return Math.abs(playerHeight - targetHeight) <= WIND_PASS_TOLERANCE;
}

export function placeBridgePiece(slots: BridgeSlots, pieceId: string, slotIndex: number): BridgeSlots | null {
  if (slotIndex < 0 || slotIndex >= slots.length || slots[slotIndex] !== null || slots.includes(pieceId)) return null;
  return slots.map((piece, index) => index === slotIndex ? pieceId : piece);
}

export function removeBridgePiece(slots: BridgeSlots, slotIndex: number): BridgeSlots | null {
  if (slotIndex < 0 || slotIndex >= slots.length || slots[slotIndex] === null) return null;
  return slots.map((piece, index) => index === slotIndex ? null : piece);
}
