# 快速开始指南

## 🚀 3 步启动应用

### 步骤 1: 配置 API Key
```bash
cd backend
cp .env.example .env
# 编辑 .env，填入你的 OpenAI API Key
```

### 步骤 2: 安装依赖
```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

### 步骤 3: 启动应用
```bash
# 方式一：使用启动脚本（推荐）
./start.sh

# 方式二：手动启动
# 终端1 - 启动后端
cd backend && npm start

# 终端2 - 启动前端
cd frontend && npm run dev
```

## 📱 访问应用

打开浏览器访问：**http://localhost:5173**

## 🌐 部署到 Vercel

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录
vercel login

# 3. 部署
vercel

# 4. 添加环境变量
vercel env add OPENAI_API_KEY

# 5. 生产部署
vercel --prod
```

## 📝 注意事项

- ✅ 确保 Node.js 版本 >= 16
- ✅ 确保 `.env` 文件中有有效的 OpenAI API Key
- ✅ 不要将 `.env` 文件提交到 Git
- ✅ 后端默认运行在 3001 端口
- ✅ 前端默认运行在 5173 端口

## 🐛 遇到问题？

查看完整文档：[README.md](./README.md)
