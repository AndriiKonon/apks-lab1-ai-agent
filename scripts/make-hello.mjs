import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const buildDir = join(process.cwd(), "build");
mkdirSync(buildDir, { recursive: true });

// POSIX executable wrapper (Linux / macOS)
const posixWrapper = `#!/usr/bin/env sh
SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
exec node "$SCRIPT_DIR/index.js" "$@"
`;
const posixPath = join(buildDir, "hello");
writeFileSync(posixPath, posixWrapper, { encoding: "utf8" });
try {
  chmodSync(posixPath, 0o755);
} catch {
  // chmod is a no-op on some Windows filesystems
}

// Windows executable wrapper
const winWrapper = `@echo off
node "%~dp0index.js" %*
`;
const winPath = join(buildDir, "hello.cmd");
writeFileSync(winPath, winWrapper, { encoding: "utf8" });

console.log("Generated executable wrappers: build/hello and build/hello.cmd");
