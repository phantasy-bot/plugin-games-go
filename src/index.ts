import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UgamesUgoPlugin extends BasePlugin {
  readonly name = "games-go";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "games-go plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-games-go",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UgamesUgoPlugin] Initialized");
  }
}

export default UgamesUgoPlugin;
