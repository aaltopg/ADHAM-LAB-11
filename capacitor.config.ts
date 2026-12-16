import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.adhamlab.eleven",
  appName: "ADHAM LAB 11",
  webDir: "dist",
  bundledWebRuntime: false,
  backgroundColor: "#090b18",
  android: { allowMixedContent: false },
};

export default config;
