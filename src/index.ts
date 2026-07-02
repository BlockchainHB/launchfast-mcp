#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
  type CallToolResult,
  type ListResourcesResult,
  type ReadResourceResult,
} from '@modelcontextprotocol/sdk/types.js'
import { LAUNCHFAST_TOOLS } from './tool-catalog.js'

const DEFAULT_ENDPOINT = 'https://launchfastlegacyx.com/api/mcp/server'

function getEndpoint(): string {
  return process.env.LAUNCHFAST_MCP_ENDPOINT || DEFAULT_ENDPOINT
}

function getApiKey(): string | undefined {
  return process.env.LAUNCHFAST_API_KEY
}

function missingApiKeyResult(): CallToolResult {
  return {
    isError: true,
    content: [
      {
        type: 'text',
        text: [
          'Launch Fast MCP is installed, but LAUNCHFAST_API_KEY is not configured.',
          '',
          'Create a Launch Fast MCP API key in your Launch Fast account, then add it to your MCP client environment:',
          '',
          'LAUNCHFAST_API_KEY=lf_your_api_key_here',
          '',
          'Endpoint:',
          getEndpoint(),
        ].join('\n'),
      },
    ],
  }
}

async function callRemoteMcp<T>(method: string, params: unknown): Promise<T> {
  const apiKey = getApiKey()
  if (!apiKey) {
    throw new Error('LAUNCHFAST_API_KEY is not configured')
  }

  const response = await fetch(getEndpoint(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'X-LaunchFast-API-Key': apiKey,
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: Date.now(),
      method,
      params,
    }),
  })

  const text = await response.text()
  let payload: {
    result?: T
    error?: { message?: string; code?: number; data?: unknown }
  }

  try {
    payload = JSON.parse(text)
  } catch {
    throw new Error(`Launch Fast MCP returned non-JSON response (${response.status}): ${text.slice(0, 500)}`)
  }

  if (!response.ok || payload.error) {
    const message = payload.error?.message || response.statusText || 'Unknown Launch Fast MCP error'
    throw new Error(message)
  }

  if (!('result' in payload)) {
    throw new Error('Launch Fast MCP response did not include a result')
  }

  return payload.result as T
}

const server = new Server(
  {
    name: 'launchfast-mcp',
    version: '2.0.0',
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
    instructions:
      'Use Launch Fast for Amazon FBA product research, keyword research, supplier research, IP checks, rank tracking, seller analytics, Brand Analytics, and Amazon Ads analysis. Prefer read-only tools unless the user explicitly asks to track or untrack an ASIN.',
  }
)

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: LAUNCHFAST_TOOLS,
}))

server.setRequestHandler(CallToolRequestSchema, async (request): Promise<CallToolResult> => {
  if (!getApiKey()) {
    return missingApiKeyResult()
  }

  try {
    return await callRemoteMcp<CallToolResult>('tools/call', request.params)
  } catch (error) {
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text: `Launch Fast MCP error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        },
      ],
    }
  }
})

server.setRequestHandler(ListResourcesRequestSchema, async (request): Promise<ListResourcesResult> => {
  try {
    return await callRemoteMcp<ListResourcesResult>('resources/list', request.params ?? {})
  } catch {
    return { resources: [] }
  }
})

server.setRequestHandler(ReadResourceRequestSchema, async (request): Promise<ReadResourceResult> => {
  return await callRemoteMcp<ReadResourceResult>('resources/read', request.params)
})

const transport = new StdioServerTransport()
await server.connect(transport)
