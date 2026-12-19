@echo off
setlocal

echo === [CI Windows] Installing dependencies ===
call npm ci || exit /b 1

echo === [CI Windows] Building TypeScript project ===
call npm run build || exit /b 1

echo === [CI Windows] Running generated executable build\hello.cmd ===
call build\hello.cmd || exit /b 1

echo === [CI Windows] Running Vitest unit tests ===
call npm test || exit /b 1

echo === [CI Windows] All checks PASSED ===
exit /b 0
