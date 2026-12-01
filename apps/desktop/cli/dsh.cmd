@echo off
setlocal DisableDelayedExpansion
set "ELECTRON_RUN_AS_NODE=1"
set "electron=%~dp0..\..\..\..\Ada X.exe"
if not exist "%electron%" set "electron=%~dp0..\..\..\..\DeepSeek Harness.exe"
"%electron%" --expose-internals "%~dp0..\..\..\app.asar\dsh\node_modules\@deepseek-ai\dsh-desktop-host\lib\cli.js" %*
exit /b %errorlevel%
