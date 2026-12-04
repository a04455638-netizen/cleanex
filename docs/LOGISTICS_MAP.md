# CLEANIX Logistics Map (Leaflet + OpenStreetMap)

- **Library**: `leaflet` + `react-leaflet` loaded dynamically (`ssr: false`) via `src/features/deliveries/components/logistics-map.tsx`.
- **Default Center**: Tashkent, Uzbekistan (`41.2995, 69.2401`).
- **Tile Provider**: Configurable via `NEXT_PUBLIC_MAP_TILE_URL`, defaulting to `https://tile.openstreetmap.org/{z}/{x}/{y}.png` for low-volume development and testing.
- **Production Alternatives**: For high-volume production traffic, configure `NEXT_PUBLIC_MAP_TILE_URL` to a dedicated tile server or commercial OSM-compatible provider.
