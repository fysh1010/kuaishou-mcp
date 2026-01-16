# Kuaishou MCP Server

一个用于快手视频去水印和解析的 Model Context Protocol (MCP) 服务器，支持快速获取快手视频信息和无水印下载链接。

## 功能特性

- ✅ 解析快手视频链接，获取视频详细信息
- ✅ 去除视频水印，获取无水印下载链接
- ✅ 获取视频标题、封面等元数据
- ✅ 支持快手完整链接格式
- ✅ 集成到 Claude Desktop，提供自然语言交互

## 安装

### 方式一：使用 npx（推荐）

无需手动安装，直接在 Claude Desktop 配置中使用：

```json
{
  "mcpServers": {
    "kuaishou": {
      "command": "npx",
      "args": ["-y", "mcp-server-kuaishou"]
    }
  }
}
```

### 方式二：全局安装

```bash
npm install -g mcp-server-kuaishou
```

然后在 Claude Desktop 配置中使用：

```json
{
  "mcpServers": {
    "kuaishou": {
      "command": "mcp-server-kuaishou"
    }
  }
}
```

### 方式三：从源码运行

```bash
git clone https://github.com/fysh1010/kuaishou-mcp.git
cd kuaishou-mcp
npm install
npm run build
```

然后在 Claude Desktop 配置中使用：

```json
{
  "mcpServers": {
    "kuaishou": {
      "command": "node",
      "args": ["E:\\path\\to\\kuaishou-mcp\\build\\index.js"]
    }
  }
}
```

## 配置 Claude Desktop

### Windows

1. 打开配置文件：`%APPDATA%\Claude\claude_desktop_config.json`
2. 添加以下配置：

```json
{
  "mcpServers": {
    "kuaishou": {
      "command": "npx",
      "args": ["-y", "mcp-server-kuaishou"]
    }
  }
}
```

3. 保存文件并重启 Claude Desktop

### macOS

1. 打开配置文件：`~/Library/Application Support/Claude/claude_desktop_config.json`
2. 添加配置（同上）
3. 保存文件并重启 Claude Desktop

### Linux

1. 打开配置文件：`~/.config/Claude/claude_desktop_config.json`
2. 添加配置（同上）
3. 保存文件并重启 Claude Desktop

## 可用工具

### 1. parse_kuaishou_video

解析快手视频链接，获取视频的完整信息。

**参数：**
- `url`（必填）：快手视频链接

**示例：**

```
请解析这个快手视频：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
```

**返回数据：**

```json
{
  "code": 200,
  "msg": "解析成功",
  "data": {
    "title": "视频标题",
    "cover": "封面图片URL",
    "url": "无水印视频下载链接"
  }
}
```

### 2. get_kuaishou_video_info

获取快手视频的详细信息，包括标题、封面、视频链接。

**参数：**
- `url`（必填）：快手视频链接

**示例：**

```
获取这个视频的详细信息：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
```

### 3. remove_kuaishou_watermark

去除快手视频水印，获取无水印下载链接。

**参数：**
- `url`（必填）：快手视频链接

**示例：**

```
去除这个视频的水印：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
```

**返回数据：**

```json
{
  "code": 200,
  "msg": "解析成功",
  "data": {
    "title": "视频标题",
    "cover": "封面图片URL",
    "originalUrl": "原始视频链接",
    "noWatermarkUrl": "无水印视频下载链接"
  }
}
```

## 使用示例

### 示例 1：解析视频

**用户输入：**

```
帮我解析这个快手视频：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
```

**Claude 会自动调用：**
- `parse_kuaishou_video` 工具

**返回结果：**
视频的完整信息，包括标题、封面、无水印下载链接等。

### 示例 2：获取视频信息

**用户输入：**

```
获取这个快手视频的详细信息：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
```

**Claude 会自动调用：**
- `get_kuaishou_video_info` 工具

### 示例 3：去除水印

**用户输入：**

```
去除这个快手视频的水印：https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ
```

**Claude 会自动调用：**
- `remove_kuaishou_watermark` 工具

**返回结果：**
无水印视频下载链接，可以直接下载或分享。

## 测试

使用 MCP Inspector 测试工具：

```bash
cd kuaishou-mcp
npm run inspector
```

这会启动一个交互式测试界面，您可以测试所有可用的工具。

## 开发

### 项目结构

```
kuaishou-mcp/
├── src/
│   ├── KuaishouApi.ts    # 快手 API 封装层
│   └── index.ts          # MCP 服务器主入口
├── build/                # 编译输出目录
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript 配置
└── README.md            # 项目说明
```

### 构建项目

```bash
npm run build
```

### 监听模式开发

```bash
npm run watch
```

### 运行服务器

```bash
npm start
```

## API 说明

本 MCP Server 使用第三方 API：https://api.bugpk.com/api/kuaishou

**支持的特性：**
- ✅ 解析快手视频
- ✅ 去除视频水印
- ✅ 获取视频封面
- ✅ 获取视频标题

**API 限制：**
- 调用频率：无限制
- 响应时间：约 660ms
- 稳定性：稳定

## 注意事项

1. **视频链接格式**：支持快手完整链接格式（如 `https://www.kuaishou.com/f/xxx`）
2. **去水印功能**：仅用于个人学习和研究目的，请勿用于商业用途
3. **API 限制**：使用第三方 API，可能会有调用频率限制或服务不稳定的情况
4. **版权说明**：请遵守快手的用户协议和版权规定，尊重原创者权益
5. **隐私保护**：下载的视频请妥善保管，不要传播或用于非法用途

## 故障排除

### 问题：无法连接到 MCP Server

**解决方案：**
1. 检查 Claude Desktop 配置文件是否正确
2. 确认网络连接正常
3. 查看 Claude Desktop 日志获取详细错误信息
4. 尝试重启 Claude Desktop

### 问题：解析视频失败

**解决方案：**
1. 确认视频链接格式正确（必须是 kuaishou.com 域名）
2. 检查视频是否为公开视频
3. 确认第三方 API 服务是否正常
4. 检查网络连接是否稳定

### 问题：获取的视频链接无法播放

**解决方案：**
1. 确认视频链接已完整复制
2. 检查网络连接是否正常
3. 尝试使用浏览器直接打开链接
4. 部分视频链接可能有有效期限制

## 常见问题

**Q: 支持哪些快手链接格式？**

A: 目前支持快手完整链接，如 `https://www.kuaishou.com/f/X7XA0IJXjQwr5mQ`

**Q: 去水印后的视频质量如何？**

A: 去水印后的视频保持原始质量，不会降低分辨率或画质。

**Q: 可以批量处理视频吗？**

A: 目前一次只能处理一个视频链接，如需批量处理，请多次调用工具。

**Q: API 是否收费？**

A: 当前使用的第三方 API 是免费的，但可能会有调用频率限制。

**Q: 如何更新到最新版本？**

A: 运行 `npm update -g mcp-server-kuaishou` 更新全局安装的版本。

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

如果您发现 bug 或有功能建议，请：
1. 在 [Issues](https://github.com/fysh1010/kuaishou-mcp/issues) 中提交问题
2. Fork 本仓库
3. 创建您的特性分支
4. 提交您的更改
5. 推送到分支
6. 创建 Pull Request

## 联系方式

- GitHub: https://github.com/fysh1010/kuaishou-mcp
- Issues: https://github.com/fysh1010/kuaishou-mcp/issues

## 致谢

- [Model Context Protocol](https://modelcontextprotocol.io/) - MCP 协议
- [快手](https://www.kuaishou.com/) - 快手平台
- [API 提供方](https://api.bugpk.com/) - 提供 API 服务

## 更新日志

### v0.1.0 (2026-01-16)

- 🎉 首次发布
- ✅ 支持快手视频解析
- ✅ 支持去水印功能
- ✅ 提供三个核心工具
- ✅ 完整的使用文档

## Star History

如果这个项目对您有帮助，请给个 Star ⭐️
