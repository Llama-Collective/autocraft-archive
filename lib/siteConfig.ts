export type SiteConfig = {
  lfsExtensions: string[];
  siteName: string;
  siteDescription: string;
  pageDescriptions: {
    archives: string;
    dictionary: string;
    dictionaryExampleEntry: string;
  };
  logoSrc: string;
  basePath: string;
  assetPrefix?: string;
  siteOrigin: string;
  siteUrl: string;
  archiveRepo: {
    owner: string;
    repo: string;
    branch: string;
  };
  discordInviteUrl?: string;
  repositoryUrl?: string;
  // Namespace for iframe embed API messages; parent pages must use the same value.
  embedNamespace: string;
};

const normalizeBasePath = (value: string) => {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed || trimmed === "/") return "";
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const withoutTrailing = withLeading.endsWith("/") ? withLeading.slice(0, -1) : withLeading;
  return withoutTrailing;
};

// Deployment configuration lives here rather than env variables.
const siteOrigin = "https://autocraft.llamamc.org";
// Set to "/viewer" (or "" for root) depending on where the site is hosted.
const basePath = normalizeBasePath("");
const assetPrefix = basePath || undefined;
const siteUrl = `${siteOrigin.replace(/\/+$/, "")}${basePath || ""}`;

export const siteConfig: SiteConfig = {
  siteName: "Minecraft Autocrafting Archive",
  siteDescription: "Autocrafting made easy. A community dedicated to building and sharing autocrafting technologies in Minecraft.",
  pageDescriptions: {
    archives: "Explore an archive of autocrafting designs and creations.",
    dictionary: "A dictionary of autocrafting terms and concepts.",
    dictionaryExampleEntry: "This is an example dictionary entry used for demonstration purposes.",
  },
  logoSrc: `${basePath}/logo.png`,
  basePath,
  assetPrefix,
  siteOrigin,
  siteUrl,
  archiveRepo: {
    owner: "XPBot1",
    repo: "Autocrafting-Archive",
    branch: "main",
  },
  lfsExtensions: ["mp4", "bin", "zip"],
  repositoryUrl: "https://github.com/XPBot1/Autocrafting-Archive",
  discordInviteUrl: "https://discord.gg/guZdbQ9KQe",
  embedNamespace: "autocraft-archive",
};
