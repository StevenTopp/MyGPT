#!/bin/bash

echo "🚀 启动 MyGPT 应用..."
echo ""

# 检查是否安装了依赖
if [ ! -d "backend/node_modules" ]; then
    echo "📦 安装后端依赖..."
    cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "📦 安装前端依赖..."
    cd frontend && npm install && cd ..
fi

# 检查 .env 文件
if [ ! -f "backend/.env" ]; then
    echo "⚠️  警告: backend/.env 文件不存在"
    echo "请复制 backend/.env.example 为 backend/.env 并填入你的 OpenAI API Key"
    exit 1
fi

echo ""
echo "✅ 准备就绪！"
echo ""
echo "启动后端服务..."
cd backend && npm start &
BACKEND_PID=$!

echo "等待后端启动..."
sleep 3

echo "启动前端服务..."
cd ../frontend && npm run dev &
FRONTEND_PID=$!

echo ""
echo "================================================"
echo "✅ 应用已启动！"
echo "📱 前端地址: http://localhost:5173"
echo "🔧 后端地址: http://localhost:3001"
echo "================================================"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 等待用户中断
wait
