/**
 * Ways to contribute to GreenList.
 *
 * - `suggestionsEmail` receives suggestions posted through the landing page.
 * - `githubUrl` is the public repository for code contributions and issues.
 * - Swap the sample donation values for the real ones when ready; flip
 *   `isPlaceholder` to false so the "Sample" note disappears.
 */
export const SUPPORT_CONFIG = {
  suggestionsEmail: "danny192168@gmail.com",
  githubUrl: "https://github.com/danny192168/Green-List",
  githubLabel: "github.com/danny192168/Green-List",
  buyMeACoffee: {
    url: "https://www.buymeacoffee.com/your-handle",
    isPlaceholder: true,
  },
  gcash: {
    name: "Juan Dela Cruz",
    number: "0917 000 0000",
    isPlaceholder: true,
  },
  gotyme: {
    name: "Juan Dela Cruz",
    number: "0917 000 0000",
    isPlaceholder: true,
  },
} as const;
