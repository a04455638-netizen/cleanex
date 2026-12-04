# CLEANIX Pricing Engine

- **Location**: `src/features/pricing/utils/engine.ts`
- **Units**: `sqm`, `linear_m`, `kg`, `item`, `hour`, `fixed`
- **Rounding**: Deterministic integer UZS (`Math.round`) with 100x integer scaling for decimal dimensions.
- **Snapshots**: `order_item_pricing_snapshots` preserves historical prices when service prices change.
