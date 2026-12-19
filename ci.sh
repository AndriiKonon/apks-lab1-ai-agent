#!/usr/bin/env bash
set -euo pipefail

echo "=== [CI Unix] Installing dependencies ==="
npm ci

echo "=== [CI Unix] Building TypeScript project ==="
npm run build

echo "=== [CI Unix] Running generated executable build/hello ==="
chmod +x ./build/hello
./build/hello

echo "=== [CI Unix] Running Vitest unit tests ==="
npm test

echo "=== [CI Unix] All checks PASSED ==="
