# StockMarketAgent plugins

[StockMarketAgent Research](plugins/stockmarketagent-research/README.md) includes three skills for checking filings, comparing companies and reviewing valuations. Grok Build, Cursor, Claude Code and Codex use the same skills and hosted MCP server.

For research, turn off private reads and writes at sign-in. With write access the server can change or delete saved research and portfolio records, and set alerts that send notifications. Review [what the server can change](plugins/stockmarketagent-research/README.md#optional-account-access) and [how to interpret our ratings](plugins/stockmarketagent-research/README.md#ratings-and-conflicts-of-interest) before connecting.

Install StockMarketAgent Research from [Claude](https://claude.ai/customize/plugins/id/1fcc4c85-df24-4b3e-aae5-64c452fe6a8b%40anthropic-plugin-directory) or the [Grok and Cursor marketplace](https://cursor.com/marketplace/stockmarketagent). Both listings include the three skills and the MCP server. If you already use the [Claude connector](https://claude.ai/directory/stockmarketagent), check for duplicate tools.

## HubSpot

The [HubSpot developer project](hubspot/README.md) connects Breeze to StockMarketAgent for read-only company research. It is undergoing publisher testing. See the project guide for the permissions and a sample account briefing.

## Install from GitHub

In Claude Code run the following command.

```text
/plugin install stockmarketagent-research --marketplace poyeshsoftware/stockmarketagent-plugins
```

In a terminal with Codex installed, add the catalog and install the plugin.

```sh
codex plugin marketplace add poyeshsoftware/stockmarketagent-plugins
codex plugin add stockmarketagent-research@stockmarketagent
```

The plugin connects to the hosted [StockMarketAgent MCP server](https://stockmarketagent.ai/en/mcp). It requires a StockMarketAgent account. Coverage and data access vary by plan. Use the sign-in flow to choose the permissions you need.

## Cursor and Grok Build

Use the repository root as the plugin directory. The [Grok Build manifest](.cursor-plugin/plugin.json) points to the [skills](plugins/stockmarketagent-research/skills) and [MCP configuration](plugins/stockmarketagent-research/.mcp.json).

After reviewing the source, install it with the Grok CLI. Run `grok inspect` to check that the plugin provides three skills and one MCP server.

```sh
grok plugin install poyeshsoftware/stockmarketagent-plugins --trust
grok inspect
```

For local testing in the editor, place the repository under `~/.cursor/plugins/local/stockmarketagent-research/` and reload the window.

Sign in to StockMarketAgent when prompted. Try asking “Find Apple's annual operating cash flow and link the filing.” The answer should identify the fiscal year, currency and source. If a filing is unavailable, the skill should say what is missing. See [free access and plan limits](https://stockmarketagent.ai/en/mcp).

## Use a local copy

From this repository root, Claude Code can load the plugin for a session.

```sh
claude --plugin-dir ./plugins/stockmarketagent-research
```

For Codex, add the local catalog and install the plugin from it.

```sh
codex plugin marketplace add "$PWD"
codex plugin add stockmarketagent-research@stockmarketagent
```

Restart the client if needed and sign in through its OAuth flow. Choose only the permissions needed for research. Never commit credentials or browser exports to the repository.

## Check the package

```sh
grok plugin validate .
claude plugin validate --strict --profile directory ./plugins/stockmarketagent-research
claude plugin validate ./.claude-plugin/marketplace.json
codex plugin list --marketplace stockmarketagent --available
```

The workflows use the [StockMarketAgent research service](https://stockmarketagent.ai/en/mcp). See [support](https://stockmarketagent.ai/en/support) for connection help and plan limits.

## License

The plugin source is licensed under the [Apache License 2.0](LICENSE). The license grants no trademark rights or rights to redistribute the hosted data. [Terms of service](https://stockmarketagent.ai/en/legal/terms) and [privacy policy](https://stockmarketagent.ai/en/legal/privacy) apply to the hosted service.
