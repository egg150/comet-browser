@echo off
chcp 65001 >nul
echo ═══════════════════════════════════════════════════════
echo 🚀 COMET BROWSER - GitHub 上传助手
echo ═══════════════════════════════════════════════════════
echo.

REM 检查是否安装了 Git
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未检测到 Git！
    echo.
    echo 请先安装 Git:
    echo 1. 访问 https://git-scm.com/download/win
    echo 2. 下载并安装 Git for Windows
    echo 3. 重启命令提示符后再运行此脚本
    echo.
    pause
    exit /b 1
)

echo ✅ Git 已安装
echo.

REM 获取用户输入
set /p GITHUB_USERNAME="请输入您的 GitHub 用户名: "
set /p REPO_NAME="请输入仓库名称 (默认: comet-browser-invite): "

REM 设置默认仓库名
if "%REPO_NAME%"=="" set REPO_NAME=comet-browser-invite

echo.
echo ═══════════════════════════════════════════════════════
echo 📦 准备上传到: https://github.com/%GITHUB_USERNAME%/%REPO_NAME%
echo ═══════════════════════════════════════════════════════
echo.
echo ⚠️  请先确保您已在 GitHub 创建了这个仓库！
echo    如果还没创建，请访问: https://github.com/new
echo.
set /p CONFIRM="确认继续? (Y/N): "

if /i not "%CONFIRM%"=="Y" (
    echo.
    echo ❌ 已取消
    pause
    exit /b 0
)

echo.
echo ═══════════════════════════════════════════════════════
echo 🔄 开始上传...
echo ═══════════════════════════════════════════════════════
echo.

REM 初始化 Git 仓库
echo [1/5] 初始化 Git 仓库...
git init
if %errorlevel% neq 0 goto :error

REM 添加所有文件
echo [2/5] 添加文件到暂存区...
git add .
if %errorlevel% neq 0 goto :error

REM 提交
echo [3/5] 创建初始提交...
git commit -m "Initial commit - Comet Browser Landing Page"
if %errorlevel% neq 0 goto :error

REM 重命名分支为 main
echo [4/5] 设置主分支...
git branch -M main
if %errorlevel% neq 0 goto :error

REM 添加远程仓库
echo [5/5] 连接到 GitHub 仓库...
git remote add origin https://github.com/%GITHUB_USERNAME%/%REPO_NAME%.git
if %errorlevel% neq 0 (
    echo ⚠️  远程仓库已存在，尝试更新...
    git remote set-url origin https://github.com/%GITHUB_USERNAME%/%REPO_NAME%.git
)

REM 推送到 GitHub
echo [推送] 上传文件到 GitHub...
echo.
echo 📝 您可能需要输入 GitHub 凭据:
echo    - 用户名: %GITHUB_USERNAME%
echo    - 密码: 使用 Personal Access Token (不是账号密码)
echo.
echo 💡 如何获取 Personal Access Token:
echo    1. 访问 https://github.com/settings/tokens
echo    2. 点击 "Generate new token" → "Generate new token (classic)"
echo    3. 勾选 "repo" 权限
echo    4. 生成并复制 token
echo    5. 在密码处粘贴 token
echo.
pause

git push -u origin main
if %errorlevel% neq 0 goto :error

echo.
echo ═══════════════════════════════════════════════════════
echo ✅ 上传成功！
echo ═══════════════════════════════════════════════════════
echo.
echo 🌐 您的 GitHub 仓库:
echo    https://github.com/%GITHUB_USERNAME%/%REPO_NAME%
echo.
echo 🚀 下一步: 部署到 Vercel
echo    1. 访问 https://vercel.com/new
echo    2. 点击 "Import Git Repository"
echo    3. 选择 %REPO_NAME%
echo    4. 点击 "Deploy"
echo.
echo ═══════════════════════════════════════════════════════
pause
exit /b 0

:error
echo.
echo ═══════════════════════════════════════════════════════
echo ❌ 上传失败！
echo ═══════════════════════════════════════════════════════
echo.
echo 可能的原因:
echo 1. GitHub 仓库不存在 - 请先在 https://github.com/new 创建
echo 2. 仓库名称或用户名错误
echo 3. 没有权限访问仓库
echo 4. 网络连接问题
echo.
echo 💡 手动上传方法:
echo 1. 访问 https://github.com/%GITHUB_USERNAME%/%REPO_NAME%
echo 2. 点击 "uploading an existing file"
echo 3. 拖放所有文件到页面
echo 4. 点击 "Commit changes"
echo.
pause
exit /b 1
