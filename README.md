# Launch Fast MCP

Launch Fast MCP is a remote MCP server for Amazon sellers. It connects Claude,
ChatGPT, Codex, Claude Code, Cursor and other AI apps to Amazon market and
product research, your Amazon Seller Central data and your Amazon Ads account.

Full documentation: https://docs.launchfastlegacyx.com/mcp

## Server URL

```text
https://launchfastlegacyx.com/api/mcp/server
```

Streamable HTTP with OAuth sign-in. Your AI app opens a Launch Fast sign-in
page in the browser, you choose which permissions it gets, and it never sees
your Launch Fast password. No API key or Amazon API credentials are needed,
and there is nothing to install. Apps that cannot sign in with OAuth can use
a Launch Fast API key instead: see [docs/authentication.md](docs/authentication.md).

MCP is part of the paid Launch Fast Growth and Scale plans.

## Connect

### Claude

In Claude, open **Customize > Connectors**, choose **+ Add**, then **Add custom
connector**. Paste the server URL, choose **Register automatically** for the
OAuth client, and sign in to Launch Fast.

### ChatGPT

Go to `chatgpt.com/plugins`, choose **+**, then **Add custom MCP server**. Paste
the server URL, choose **OAuth**, and sign in to Launch Fast.

### Claude Code

```bash
claude mcp add --transport http --scope user launchfast https://launchfastlegacyx.com/api/mcp/server
claude mcp login launchfast
```

### Codex

```bash
codex mcp add launchfast --url https://launchfastlegacyx.com/api/mcp/server
codex mcp login launchfast
```

### Other apps

Any app that supports remote MCP servers with OAuth works, including Cursor,
VS Code, Grok, Perplexity and Gemini CLI. Add the server URL and sign in when
the app asks. Example configs for Cursor and VS Code are in
[examples/](examples/). Launch Fast **Settings > MCP & API keys** shows the
steps for each app.

## What it does

| Group | What it covers | Amazon connection |
| --- | --- | --- |
| Research | Markets, products, Best Sellers, keywords, suppliers and research runs | Not needed |
| Rank tracking | Tracked ASINs and their keyword ranks | Not needed |
| Saving | Saved keyword researches and your Launch List | Not needed |
| Amazon account | Sales, inventory, finance and Brand Analytics | Seller Central |
| Amazon Ads reports | Sponsored Products reports and diagnostics | Amazon Ads |
| Amazon Ads changes | Bids, budgets, status, keywords, new campaigns and undo | Amazon Ads |

The 36 tools: [docs/tools.md](docs/tools.md). Each tool's cost and permission:
https://docs.launchfastlegacyx.com/mcp/tools

Most tools only read data. The Amazon Ads change tools change your Sponsored
Products ads right away. Each change is recorded in Launch Fast and can be
undone. Launch Fast MCP does not place orders, edit listings, change prices,
issue refunds or contact customers.

## Example prompts

```text
Find kitchen markets under $25 that are growing and not dominated by big brands.
```

```text
Which keywords am I missing in my garlic press keyword research?
```

```text
Diagnose my Sponsored Products for the last 30 days and show me the wasted spend.
```

```text
Start tracking B0FQ5JMQ9X and show me where it ranks.
```

## The old npm bridge

Earlier versions of this repo published a local stdio bridge
(`npx -y launchfast-mcp` or `@launchfast/mcp`) that used a Launch Fast API key.
It is no longer the way to connect: its tool list is from the first version of
the server. Connect to the server URL above instead.

## Links

- Documentation: https://docs.launchfastlegacyx.com/mcp
- Website: https://launchfastlegacyx.com
- Privacy: https://launchfastlegacyx.com/privacy
- Support: admin@launchfastlegacyx.com

## License

MIT
