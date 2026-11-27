# SchoolDay Homepage

欧阳的个人主页：纯静态项目导航页，聚合展示并跳转到各自独立部署的项目与工具。在线访问：https://www.datelive.de5.net

## 功能与结构

- `index.html` — 主导航页：8 张项目卡片，亮暗主题切换、响应式，纯静态 HTML/CSS/JS，无构建步骤
- `site/` — 个人作品集（6 年 WebGIS + AI Agent 工程化简历），已合并进本仓库，不再单独部署
- 其余项目均独立部署，通过主页卡片跳转：

| 项目 | 地址 | 说明 / 访问 |
| --- | --- | --- |
| 3x-ui 节点面板 | https://3x-ui.datelive.de5.net/page/panel | 多协议入站、流量统计与多用户配额；需登录 |
| Komari 服务器监控 | https://komari.datelive.de5.net | 多机在线率、负载、内存与流量实时看板；需登录 |
| CPAMP 管理面板 | https://cpamp.datelive.de5.net | 自托管 CLIProxyAPI 面板：请求记录、用量成本、配额与健康度；需登录 |
| New API 网关 | https://newapi.datelive.de5.net | 大模型 API 统一网关：多上游渠道、密钥与额度管理；需登录 |
| CrowdSec 入侵防护 | https://crowdsec.datelive.de5.net | 基于社区威胁情报的入侵检测与 IP 封禁；需登录 |
| Magpie 在线代理 | https://magpie.datelive.de5.net | 多模型聚合、Token 控制与用量管理；邮箱 OTP / Cloudflare 账号登录 |
| 股票分析系统 | https://stock.datelive.de5.net | 全市场扫描、竞价监控、历史回测与实时自选信号；邮箱 OTP / Cloudflare 账号登录 |

## 运行 / 部署

本地预览：双击 `启动SchoolDay站点.bat`，或运行：

```bash
python -m http.server 8000
```

访问 http://localhost:8000 。

部署（Cloudflare Pages）：
1. 连接 GitHub 仓库
2. 构建设置：框架预设 None、构建命令留空、构建输出目录 `/`
3. 自定义域名：www.datelive.de5.net

## 注意事项

- 主页本身不做访问控制：卡片地址在 HTML 源码中直接可见，且子域签发 TLS 证书后进入 Certificate Transparency 日志（crt.sh 可枚举全部子域），不要指望靠隐藏地址保密。
- 真正的拦截靠 Cloudflare Zero Trust Access（Self-hosted 应用 + One-time PIN 邮箱验证码）：未登录者连 HTML 都拿不到；面板自身登录保留，两层防护而非替代；并给 Cloudflare 账号本身开 2FA。
- 各服务改默认口令（3x-ui 默认 `admin/admin`、New API 默认 `root/123456`）并关闭 New API 自由注册；CrowdSec 的 LAPI（默认 8080）勿暴露公网并确保 bouncer 生效；CPAMP 持有上游账号凭据，建议用 Access 或 IP 白名单收进内网；各服务跟随上游 release 更新。
