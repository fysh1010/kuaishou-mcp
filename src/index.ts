#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { KuaishouApi } from './KuaishouApi.js';

const kuaishouApi = new KuaishouApi();

const server = new Server(
  {
    name: 'mcp-server-kuaishou',
    version: '0.1.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'parse_kuaishou_video',
        description: '解析快手视频链接，获取视频的完整信息，包括标题、封面、无水印视频链接',
        inputSchema: {
          type: 'object',
          properties: {
            url: {
              type: 'string',
              description: '快手视频链接',
            },
          },
          required: ['url'],
        },
      },
      {
        name: 'get_kuaishou_video_info',
        description: '获取快手视频的详细信息，包括标题、封面、视频链接',
        inputSchema: {
          type: 'object',
          properties: {
            url: {
              type: 'string',
              description: '快手视频链接',
            },
          },
          required: ['url'],
        },
      },
      {
        name: 'remove_kuaishou_watermark',
        description: '去除快手视频水印，获取无水印视频下载链接',
        inputSchema: {
          type: 'object',
          properties: {
            url: {
              type: 'string',
              description: '快手视频链接',
            },
          },
          required: ['url'],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    const { name, arguments: args } = request.params;

    switch (name) {
      case 'parse_kuaishou_video': {
        const url = String(args?.url || '');
        if (!url) {
          throw new Error('视频链接不能为空');
        }
        
        const result = await kuaishouApi.parseVideo(url);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case 'get_kuaishou_video_info': {
        const url = String(args?.url || '');
        if (!url) {
          throw new Error('视频链接不能为空');
        }
        
        const result = await kuaishouApi.getVideoInfo(url);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case 'remove_kuaishou_watermark': {
        const url = String(args?.url || '');
        if (!url) {
          throw new Error('视频链接不能为空');
        }
        
        const result = await kuaishouApi.removeWatermark(url);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error('未知工具: ' + name);
    }
  } catch (error: any) {
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              error: true,
              message: error.message,
              tool: request.params.name,
              arguments: request.params.arguments,
            },
            null,
            2
          ),
        },
      ],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('快手 MCP 服务器已启动');
}

main().catch((error) => {
  console.error('服务器启动失败', error);
  process.exit(1);
});
