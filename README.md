# ClawWatch - OpenClaw Automation Monitor

OpenClaw 自动化任务的可视化监控中心

## 功能特性

- 📊 **实时监控仪表板** - 任务状态、成功率、趋势图表
- 📋 **任务管理** - 统一管理所有 Cron/Heartbeat/Agent 任务
- 🔔 **智能告警** - 任务失败自动通知，支持多渠道
- 📈 **数据分析** - 执行历史、性能统计、资源使用
- ⚙️ **任务控制** - 启停任务、手动触发、参数调整
- 🔍 **日志查看** - 实时日志、历史搜索、错误定位

## 技术栈

- Next.js 14 + React + TypeScript
- Tailwind CSS
- Prisma + SQLite
- Recharts 图表
- Zustand 状态管理

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local`：
```
DATABASE_URL="file:./clawwatch.db"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. 初始化数据库

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

默认账号：admin / admin123

## 部署

### 构建

```bash
npm run build
```

### 生产环境启动

```bash
npm start
```

### Docker 部署

```bash
docker build -t clawwatch .
docker run -p 3000:3000 clawwatch
```

## 配置说明

### 自动发现 OpenClaw 任务

在设置页面配置 OpenClaw 工作区路径，系统会自动扫描：
- HEARTBEAT.md 中的心跳任务
- Cron 定时任务
- Agent 项目

### 告警渠道配置

支持以下告警方式（在设置中配置）：
- 邮件
- Webhook
- 钉钉
- 企业微信
- Telegram

## License

MIT
