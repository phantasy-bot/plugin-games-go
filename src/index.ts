import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class GamesGoPlugin extends BasePlugin {
  name = "games-go";
  version = "2.0.0";
  description = "Go game plugin for Phantasy companions.";

  protected displayName = "Games Go";
  protected category = "games";
  protected tags = ["go","games","play","companion"];
  protected permissions = [];
  protected workspace = "character" as const;
  protected extensionKind = "behavior" as const;
  protected adminSurface =   {
    "tabId": "games-go",
    "label": "Games Go",
    "section": "character",
    "workspace": "character",
    "kind": "generic",
    "keywords": [
      "go",
      "games",
      "play",
      "companion"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default GamesGoPlugin;
