# Codex Setup

Use the hosted Launch Fast MCP endpoint when your client supports remote HTTP
MCP servers:

```json
{
  "mcpServers": {
    "launchfast": {
      "type": "http",
      "url": "https://launchfastlegacyx.com/api/mcp/server",
      "headers": {
        "X-LaunchFast-API-Key": "lf_your_api_key_here"
      }
    }
  }
}
```

Use the local stdio bridge for clients that require a local command:

```json
{
  "mcpServers": {
    "launchfast": {
      "command": "npx",
      "args": ["-y", "@launchfast/mcp"],
      "env": {
        "LAUNCHFAST_API_KEY": "lf_your_api_key_here"
      }
    }
  }
}
```
