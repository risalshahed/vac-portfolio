import { cacheLife } from "next/cache";

// Cached so the current time can be read during static prerendering.
export const getCurrentYear = async () => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};
