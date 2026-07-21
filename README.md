# 你是个什么东西？ / What the Hell Are You?

娱乐向人格测试。手机优先，无需登录。

## 本地开发

```bash
npm install
npm run dev
```

- 前端：http://localhost:5173  
- 后端：http://localhost:3000  

## 本地生产模式（打包后单端口）

```bash
npm run build
npm start
```

访问 http://localhost:3000

---

## 给朋友试用：怎么部署

### 方案 A：今天就让朋友点开（临时外网，电脑别关机）

适合：先给几个朋友试玩，链接可能几小时后失效。

1. 在项目目录执行：

```bash
npm install
npm run build
npm start
```

2. **另开一个终端**，任选一种穿透：

**Cloudflare（推荐，免费）：**

```bash
npx cloudflared tunnel --url http://localhost:3000
```

终端里会打印一个 `https://xxxx.trycloudflare.com` 链接，把这个发给朋友。

**或 ngrok：**

```bash
npx ngrok http 3000
```

注意：你电脑要保持开机、`npm start` 不要关；微信里个别临时域名可能被拦截，打不开就换浏览器打开，或用方案 B。

---

### 方案 B：挂到网上（推荐，链接可长期用）

用 [Render](https://render.com) 免费 Web Service（或 Railway / Fly.io，步骤类似）。

1. 把代码推到 GitHub（新建仓库后上传本项目）。
2. 打开 Render → **New → Web Service** → 连接该仓库。
3. 填写：

| 项 | 值 |
|----|-----|
| Runtime | Node |
| Build Command | `npm install && npm run build` |
| Start Command | `npm start` |
| Instance | Free |

4. 创建后得到类似：`https://你的服务名.onrender.com`  
   把这个链接发给朋友即可（手机浏览器 / 微信打开）。

说明：Render 免费实例一段时间没人访问会休眠，第一次打开可能要等 30–60 秒，属正常。

---

### 方案 C：买一台云服务器（长期、可加自己的域名）

腾讯云 / 阿里云轻量，装 Node 18+ 后：

```bash
git clone <你的仓库>
cd WhattheHellAreYou
npm install
npm run build
npm start
```

用 Nginx 反代到 3000，并配 HTTPS。适合以后正式运营、接广告。

---

## 功能摘要

- 22 题测试 + 结果页 + 形象占比统计 + 转发计数  
- 数据存在服务器本地 `server/data/stats.json`（换机器不会自动带上，重要数据请备份）  
- 广告位已预留；微信原生分享卡片需后续配公众号  

## 接口

- `GET /api/questions`  
- `POST /api/submit` `{ "answers": number[] }`  
- `POST /api/share`  
- `GET /api/stats` / `GET /api/stats/:personaId`  
