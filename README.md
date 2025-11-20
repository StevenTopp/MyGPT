# 简易 GPT 前端

一个类似 ChatGPT 的全栈 Web 应用，使用 React + Vite 前端和 Express 后端。

## 📁 项目结构

```
MyGPT/
├── backend/              # 后端服务
│   ├── server.js        # Express 服务器
│   ├── package.json     # 后端依赖
│   ├── .env             # 环境变量（需要自己创建）
│   └── .env.example     # 环境变量示例
├── frontend/            # 前端应用
│   ├── src/
│   │   ├── App.jsx      # 主应用组件
│   │   ├── App.css      # 样式文件
│   │   └── main.jsx     # 入口文件
│   ├── index.html       # HTML 模板
│   ├── package.json     # 前端依赖
│   ├── vite.config.js   # Vite 配置
│   └── .env.example     # 前端环境变量示例
├── vercel.json          # Vercel 部署配置
└── README.md            # 项目说明
```

## 🚀 本地开发

### 1. 安装依赖

```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

### 2. 配置环境变量

**后端配置：**
```bash
cd backend
cp .env.example .env
# 编辑 .env 文件，填入你的 OpenAI API Key
```

`.env` 文件内容：
```
OPENAI_API_KEY=sk-your-actual-api-key-here
PORT=3001
```

**前端配置（可选）：**
```bash
cd frontend
cp .env.example .env
```

### 3. 启动服务

**启动后端：**
```bash
cd backend
npm start
# 后端将运行在 http://localhost:3001
```

**启动前端（新终端）：**
```bash
cd frontend
npm run dev
# 前端将运行在 http://localhost:5173
```

### 4. 访问应用

打开浏览器访问：`http://localhost:5173`

## 🌐 部署到 Vercel

### 方式一：通过 Vercel CLI

1. **安装 Vercel CLI**
```bash
npm install -g vercel
```

2. **登录 Vercel**
```bash
vercel login
```

3. **部署项目**
```bash
# 在项目根目录执行
vercel
```

4. **设置环境变量**
```bash
vercel env add OPENAI_API_KEY
# 输入你的 OpenAI API Key
```

5. **重新部署**
```bash
vercel --prod
```

### 方式二：通过 Vercel 网站

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Import Project"
3. 连接你的 GitHub 仓库
4. 在 "Environment Variables" 中添加：
   - `OPENAI_API_KEY`: 你的 OpenAI API Key
5. 点击 "Deploy"

## 📦 部署到其他平台

### Railway

1. 访问 [railway.app](https://railway.app)
2. 创建新项目，连接 GitHub 仓库
3. 添加环境变量 `OPENAI_API_KEY`
4. Railway 会自动检测并部署

### Render

**后端部署：**
1. 创建 Web Service
2. 连接仓库，设置根目录为 `backend`
3. 构建命令：`npm install`
4. 启动命令：`npm start`
5. 添加环境变量 `OPENAI_API_KEY`

**前端部署：**
1. 创建 Static Site
2. 连接仓库，设置根目录为 `frontend`
3. 构建命令：`npm run build`
4. 发布目录：`dist`
5. 添加环境变量 `VITE_API_BASE_URL`（后端 URL）

## ⚙️ 功能特性

- ✅ 多会话管理（可创建多个对话）
- ✅ 模型选择（支持 GPT-4.1、GPT-5.1 等）
- ✅ 实时对话
- ✅ 深色主题 UI
- ✅ 响应式设计
- ✅ API Key 安全存储在后端

## 🔒 安全说明

- **永远不要**将 `.env` 文件提交到 Git
- **永远不要**在前端代码中硬编码 API Key
- 所有 OpenAI API 调用都通过后端进行
- 生产环境使用环境变量管理敏感信息

## 🛠️ 技术栈

**前端：**
- React 18
- Vite 5
- CSS3（原生样式）

**后端：**
- Node.js
- Express
- OpenAI API
- CORS
- dotenv

## 📝 开发说明

### 修改模型列表

编辑 `frontend/src/App.jsx` 中的 `MODELS` 数组：

```javascript
const MODELS = [
  { id: "gpt-4.1-mini", label: "GPT-4.1 Mini（便宜）" },
  { id: "gpt-4.1", label: "GPT-4.1" },
  { id: "gpt-5.1", label: "GPT-5.1" },
];
```

### 修改样式

编辑 `frontend/src/App.css` 文件，所有样式都在这里。

### 添加新功能

- 后端 API：修改 `backend/server.js`
- 前端逻辑：修改 `frontend/src/App.jsx`

## 🐛 常见问题

**Q: 前端无法连接后端？**
- 确保后端已启动在 `http://localhost:3001`
- 检查 Vite 配置中的 proxy 设置
- 查看浏览器控制台的错误信息

**Q: OpenAI API 调用失败？**
- 确认 `.env` 中的 `OPENAI_API_KEY` 正确
- 检查 API Key 是否有效且有余额
- 查看后端控制台的错误日志

**Q: 部署后无法访问？**
- 确认环境变量已正确设置
- 检查前端的 `VITE_API_BASE_URL` 指向正确的后端地址
- 查看部署平台的日志

## 📄 License

MIT