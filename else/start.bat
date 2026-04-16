@echo off
echo 🚀 FreshKeep Web 应用启动
echo ===========================
echo.
echo 正在安装依赖...
call npm install

echo.
echo ✅ 依赖安装完成
echo.
echo 启动开发服务器...
echo 应用将在 http://localhost:3000 打开
echo.

call npm start
pause
