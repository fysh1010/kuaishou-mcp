# Kuaishou MCP Server

一个用于快手视频去水印和解析的 Model Context Protocol (MCP) 服务器。

## 功能特性

- ✅ 解析快手视频链接
- ✅ 获取视频详细信息（标题、封面、视频链接）
- ✅ 去除视频水印，获取无水印下载链接
- ✅ 支持快手完整链接

## 安装

### 方式一：使用 npx（推荐）

`json
{
  'mcpServers': {
    'kuaishou': {
      'command': 'npx',
      'args': ['-y', 'mcp-server-kuaishou']
    }
  }
}
`

### 方式二：全局安装

`ash
npm install -g mcp-server-kuaishou
`

`json
{
  'mcpServers': {
    'kuaishou': {
      'command': 'mcp-server-kuaishou'
    }
  }
}
`

### 方式三：从源码运行

`ash
git clone https://github.com/fysh1010/kuaishou-mcp.git
cd kuaishou-mcp
npm install
npm run build
`

`json
{
  'mcpServers': {
    'kuaishou': {
      'command': 'node',
      'args': ['E:\\\\path\\\\to\\\\kuaishou-mcp\\\\build\\\\index.js']
    }
  }
}
`

## 配置 Claude Desktop

### Windows

打开配置文件：\%APPDATA%\\Claude\\claude_desktop_config.json\

添加配置：

`json
{
  'mcpServers': {
    'kuaishou': {
      'command': 'npx',
      'args': ['-y', 'mcp-server-kuaishou']
    }
  }
}
`

### macOS

打开配置文件：\~/Library/Application Support/Claude/claude_desktop_config.json\

添加配置：

`json
{
  'mcpServers': {
    'kuaishou': {
      'command': 'npx',
      'args': ['-y', 'mcp-server-kuaishou']
    }
  }
}
`

### Linux

打开配置文件：\~/.config/Claude/claude_desktop_config.json\

添加配置：

`json
{
  'mcpServers': {
    'kuaishou': {
      'command': 'npx',
      'args': ['-y', 'mcp-server-kuaishou']
    }
  }
}
`

## 可用工具

### 1. parse_kuaishou_video

解析快手视频链接，获取完整信息。

**参数：**
- \url\ (必填): 快手视频链接

**示例：**
\\\
请解析这个快手视频：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
\\\

**返回数据：**
\\\json
{
  'code': 200,
  'msg': '解析成功',
  'data': {
    'title': '视频标题',
    'cover': '封面图片URL',
    'url': '无水印视频下载链接'
  }
}
\\\

### 2. get_kuaishou_video_info

获取快手视频的详细信息。

**参数：**
- \url\ (必填): 快手视频链接

**示例：**
\\\
获取这个视频的详细信息：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
\\\

### 3. remove_kuaishou_watermark

去除快手视频水印，获取无水印下载链接。

**参数：**
- \url\ (必填): 快手视频链接

**示例：**
\\\
去除这个视频的水印：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
\\\

**返回数据：**
\\\json
{
  'code': 200,
  'msg': '解析成功',
  'data': {
    'title': '视频标题',
    'cover': '封面图片URL',
    'originalUrl': '原始视频链接',
    'noWatermarkUrl': '无水印视频下载链接'
  }
}
\\\

## 使用示例

### 示例 1：解析视频

**用户输入：**
\\\
帮我解析这个快手视频：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
\\\

**Claude 会自动调用：**
- \parse_kuaishou_video\ 工具

### 示例 2：去除水印

**用户输入：**
\\\
去除这个快手视频的水印：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
\\\

**Claude 会自动调用：**
- \emove_kuaishou_watermark\ 工具

## 测试

使用 MCP Inspector 测试工具：

\\\ash
npm run inspector
\\\

## 开发

### 项目结构

\\\
kuaishou-mcp/
├── src/
│   ├── KuaishouApi.ts    # 快手 API 封装层
│   └── index.ts          # MCP 服务器主入口
├── build/                # 编译输出目录
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript 配置
└── README.md            # 项目说明
\\\

### 构建项目

\\\ash
npm run build
\\\

### 监听模式开发

\\\ash
npm run watch
\\\

## API 说明

本 MCP Server 使用第三方 API：\https://api.bugpk.com/api/kuaishou\

**支持的特性：**
- ✅ 解析快手视频
- ✅ 去除视频水印
- ✅ 获取视频封面
- ✅ 获取视频标题

## 注意事项

1. **视频链接格式**：支持快手完整链接
2. **去水印功能**：仅用于个人学习和研究目的
3. **API 限制**：使用第三方 API，可能会有调用频率限制
4. **版权说明**：请遵守快手的用户协议和版权规定

## 故障排除

### 问题：无法连接到 MCP Server

**解决方案：**
1. 检查 Claude Desktop 配置文件是否正确
2. 确认网络连接正常
3. 查看 Claude Desktop 日志获取详细错误信息

### 问题：解析视频失败

**解决方案：**
1. 确认视频链接格式正确
2. 检查视频是否为公开视频
3. 确认第三方 API 服务是否正常

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

- GitHub: https://github.com/fysh1010/kuaishou-mcp
- Issues: https://github.com/fysh1010/kuaishou-mcp/issues

## 致谢

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [快手](https://www.kuaishou.com/)
- [API 提供方](https://api.bugpk.com/)
