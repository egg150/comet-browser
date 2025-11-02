@echo off
chcp 65001 >nul
color 0A
cls
echo.
echo ═══════════════════════════════════════════════════════
echo           🌠 COMET BROWSER 部署助手 🚀
echo ═══════════════════════════════════════════════════════
echo.
echo    📦 项目位置: %CD%
echo.
echo ═══════════════════════════════════════════════════════
echo.
echo    选择部署方式:
echo.
echo    [1] 🌐 Netlify 拖放部署 (最简单 - 推荐新手)
echo        - 无需 Git 或命令行
echo        - 直接拖放文件夹
echo        - 3分钟完成
echo.
echo    [2] 🚀 Vercel 部署 (推荐 - 更专业)
echo        - 需要 GitHub 账号
echo        - 自动化 CI/CD
echo        - 更快的 CDN
echo.
echo    [3] 📁 上传到 GitHub (准备工作)
echo        - 为 Vercel 部署准备
echo        - 创建 Git 仓库
echo.
echo    [4] 📖 查看部署文档
echo        - Netlify 部署指南
echo        - Vercel 部署指南
echo.
echo    [5] 🧪 本地测试 (启动本地服务器)
echo        - 在浏览器预览网站
echo.
echo    [0] ❌ 退出
echo.
echo ═══════════════════════════════════════════════════════
echo.
set /p CHOICE="请输入选项 (0-5): "
echo.

if "%CHOICE%"=="1" goto netlify
if "%CHOICE%"=="2" goto vercel
if "%CHOICE%"=="3" goto github
if "%CHOICE%"=="4" goto docs
if "%CHOICE%"=="5" goto test
if "%CHOICE%"=="0" goto end
goto invalid

:netlify
echo ═══════════════════════════════════════════════════════
echo 🌐 NETLIFY 拖放部署
echo ═══════════════════════════════════════════════════════
echo.
echo 📋 步骤:
echo.
echo 1. 打开浏览器访问:
echo    https://app.netlify.com/drop
echo.
echo 2. 将此文件夹拖放到浏览器窗口:
echo    %CD%
echo.
echo 3. 等待上传完成 (约30秒-1分钟)
echo.
echo 4. 获得免费域名: https://xxxx.netlify.app
echo.
echo ✅ 完成！
echo.
echo 💡 提示: 请勿关闭此文件夹窗口
echo.
start https://app.netlify.com/drop
start explorer "%CD%"
echo.
echo 🌐 已打开 Netlify Drop 页面和项目文件夹
echo    请将文件夹拖放到浏览器！
echo.
echo ═══════════════════════════════════════════════════════
pause
goto menu

:vercel
echo ═══════════════════════════════════════════════════════
echo 🚀 VERCEL 部署
echo ═══════════════════════════════════════════════════════
echo.
echo 📋 前置条件:
echo    ✅ GitHub 账号 (没有? 访问 https://github.com/join)
echo    ✅ 代码已上传到 GitHub
echo.
echo 📝 步骤:
echo.
echo 1. 如果还没上传到 GitHub，请先选择选项 [3]
echo.
echo 2. 访问 Vercel:
echo    https://vercel.com/new
echo.
echo 3. 使用 GitHub 登录
echo.
echo 4. 导入您的 GitHub 仓库
echo.
echo 5. 点击 Deploy
echo.
echo ✅ 完成！获得 .vercel.app 域名
echo.
echo ═══════════════════════════════════════════════════════
echo.
set /p OPEN_VERCEL="是否打开 Vercel 网站? (Y/N): "
if /i "%OPEN_VERCEL%"=="Y" start https://vercel.com/new
echo.
pause
goto menu

:github
echo ═══════════════════════════════════════════════════════
echo 📁 上传到 GITHUB
echo ═══════════════════════════════════════════════════════
echo.
echo 🔍 检查 Git 是否已安装...
echo.
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未安装 Git
    echo.
    echo 📥 请先安装 Git:
    echo    https://git-scm.com/download/win
    echo.
    set /p OPEN_GIT="是否打开 Git 下载页面? (Y/N): "
    if /i "!OPEN_GIT!"=="Y" start https://git-scm.com/download/win
    echo.
    pause
    goto menu
)
echo ✅ Git 已安装
echo.
echo 🚀 准备上传...
echo.
call "上传到GitHub.bat"
goto menu

:docs
echo ═══════════════════════════════════════════════════════
echo 📖 查看部署文档
echo ═══════════════════════════════════════════════════════
echo.
echo 选择要查看的文档:
echo.
echo [1] Netlify 部署指南
echo [2] Vercel 部署指南
echo [3] 查看所有文档
echo [0] 返回主菜单
echo.
set /p DOC_CHOICE="请选择 (0-3): "
echo.

if "%DOC_CHOICE%"=="1" (
    if exist "NETLIFY-部署指南.txt" (
        start notepad "NETLIFY-部署指南.txt"
    ) else (
        echo ❌ 文件不存在
    )
)
if "%DOC_CHOICE%"=="2" (
    if exist "VERCEL-部署指南.txt" (
        start notepad "VERCEL-部署指南.txt"
    ) else (
        echo ❌ 文件不存在
    )
)
if "%DOC_CHOICE%"=="3" (
    start explorer "%CD%"
)
pause
goto menu

:test
echo ═══════════════════════════════════════════════════════
echo 🧪 本地测试
echo ═══════════════════════════════════════════════════════
echo.
echo 🔍 检查 Python 是否已安装...
echo.
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未安装 Python
    echo.
    echo 💡 请使用以下方式之一:
    echo.
    echo 方式1: 双击打开 index.html (简单但功能受限)
    echo 方式2: 安装 Python 后再启动服务器
    echo.
    set /p OPEN_HTML="是否直接打开 index.html? (Y/N): "
    if /i "!OPEN_HTML!"=="Y" start index.html
    echo.
    pause
    goto menu
)

echo ✅ Python 已安装
echo.
echo 🚀 启动本地服务器...
echo.
echo 📝 服务器信息:
echo    URL: http://localhost:8000
echo    文件夹: %CD%
echo.
echo 💡 按 Ctrl+C 停止服务器
echo.
start http://localhost:8000
python -m http.server 8000
goto menu

:invalid
echo ❌ 无效选项，请重新选择
timeout /t 2 >nul
goto menu

:menu
cls
echo.
echo ═══════════════════════════════════════════════════════
echo           🌠 COMET BROWSER 部署助手 🚀
echo ═══════════════════════════════════════════════════════
echo.
echo    📦 项目位置: %CD%
echo.
echo ═══════════════════════════════════════════════════════
echo.
echo    选择部署方式:
echo.
echo    [1] 🌐 Netlify 拖放部署 (最简单 - 推荐新手)
echo    [2] 🚀 Vercel 部署 (推荐 - 更专业)
echo    [3] 📁 上传到 GitHub (准备工作)
echo    [4] 📖 查看部署文档
echo    [5] 🧪 本地测试 (启动本地服务器)
echo    [0] ❌ 退出
echo.
echo ═══════════════════════════════════════════════════════
echo.
set /p CHOICE="请输入选项 (0-5): "
echo.

if "%CHOICE%"=="1" goto netlify
if "%CHOICE%"=="2" goto vercel
if "%CHOICE%"=="3" goto github
if "%CHOICE%"=="4" goto docs
if "%CHOICE%"=="5" goto test
if "%CHOICE%"=="0" goto end
goto invalid

:end
echo.
echo ═══════════════════════════════════════════════════════
echo ✅ 感谢使用 Comet Browser 部署助手！
echo ═══════════════════════════════════════════════════════
echo.
echo 📚 更多资源:
echo    - README.md - 项目文档
echo    - NETLIFY-部署指南.txt - Netlify 详细教程
echo    - VERCEL-部署指南.txt - Vercel 详细教程
echo.
echo 💬 遇到问题？随时联系我们！
echo.
echo 祝您推广顺利！🚀
echo.
timeout /t 3
exit /b 0
