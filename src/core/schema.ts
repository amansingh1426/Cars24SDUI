import type { ScreenSchema } from "../types/ComponentModel";

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isScreen(value: unknown): value is ScreenSchema {
  if (!record(value) || value.version !== 1 || typeof value.screenId !== "string" ||
      !value.screenId.trim() || !Array.isArray(value.components)) return false;
  const ids = new Set<string>();
  return value.components.every((item: unknown) => {
    if (!record(item) || typeof item.id !== "string" || !item.id.trim() ||
        ids.has(item.id) || typeof item.type !== "string" || !record(item.props)) return false;
    ids.add(item.id);
    if (item.action !== undefined && (!record(item.action) || typeof item.action.type !== "string")) return false;
    const props = item.props;
    if (item.type === "horizontalRail") {
      return Array.isArray(props.cars) && props.cars.every(car =>
        record(car) && ["image", "name", "price", "year"].every(key => typeof car[key] === "string"));
    }
    if (item.type === "categoryChips" || item.type === "bannerCarousel") {
      const entries = item.type === "categoryChips" ? props.categories : props.images;
      return Array.isArray(entries) && entries.every(entry => typeof entry === "string");
    }
    return Object.values(props).every(v => typeof v === "string");
  });
}

export function lookup<T>(registry: Record<string, T>, type: string, fallback: T): T {
  return Object.prototype.hasOwnProperty.call(registry, type) ? registry[type] : fallback;
}
