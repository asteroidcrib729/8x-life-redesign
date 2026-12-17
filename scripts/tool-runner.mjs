import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, ".github", "tool-manifest.json");

const PINNED_TOOLS = Object.freeze({
  gitleaks: Object.freeze({
    version: "8.30.1",
    repository: "gitleaks/gitleaks",
    dirName: "gitleaks-8.30.1",
    assets: Object.freeze({
      "linux-x64": Object.freeze({
        name: "gitleaks_8.30.1_linux_x64.tar.gz",
        url: "https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz",
        sha256: "551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb",
      }),
      "win32-x64": Object.freeze({
        name: "gitleaks_8.30.1_windows_x64.zip",
        url: "https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_windows_x64.zip",
        sha256: "d29144deff3a68aa93ced33dddf84b7fdc26070add4aa0f4513094c8332afc4e",
      }),
    }),
  }),
  actionlint: Object.freeze({
    version: "1.7.12",
    repository: "rhysd/actionlint",
    dirName: "actionlint-1.7.12",
    assets: Object.freeze({
      "linux-x64": Object.freeze({
        name: "actionlint_1.7.12_linux_amd64.tar.gz",
        url: "https://github.com/rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_linux_amd64.tar.gz",
        sha256: "8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8",
      }),
      "win32-x64": Object.freeze({
        name: "actionlint_1.7.12_windows_amd64.zip",
        url: "https://github.com/rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_windows_amd64.zip",
        sha256: "6e7241b51e6817ea6a047693d8e6fed13b31819c9a0dd6c5a726e1592d22f6e9",
      }),
    }),
  }),
});

function getPlatformKey() {
  if (process.platform === "linux" && process.arch === "x64") {
    return "linux-x64";
  }
  if (process.platform === "win32" && process.arch === "x64") {
    return "win32-x64";
  }
  throw new Error(
    `Unsupported platform/arch for pinned binary runner: ${process.platform}-${process.arch}`
  );
}

function assertManifestSync(toolName, platformKey, spec, asset) {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  const mSpec = manifest?.[toolName];
  const mAsset = mSpec?.assets?.[platformKey];
  if (
    mSpec?.version !== spec.version ||
    mSpec?.repository !== spec.repository ||
    mAsset?.name !== asset.name ||
    mAsset?.sha256 !== asset.sha256
  ) {
    throw new Error(
      `Manifest mismatch for ${toolName} (${platformKey}) between scripts/tool-runner.mjs and .github/tool-manifest.json`
    );
  }
}

/**
 * Downloads, SHA-256 verifies, and caches a pinned CLI binary from `.github/tool-manifest.json`.
 */
export async function ensurePinnedTool(toolName) {
  if (!Object.hasOwn(PINNED_TOOLS, toolName)) {
    throw new Error(`Unsupported pinned tool requested: ${toolName}`);
  }

  const spec = PINNED_TOOLS[toolName];
  const platformKey = getPlatformKey();
  const asset = spec.assets[platformKey];
  if (!asset) {
    throw new Error(`No asset configured for ${toolName} on ${platformKey}`);
  }

  assertManifestSync(toolName, platformKey, spec, asset);

  const toolDir = path.join(ROOT, ".local", "tools", spec.dirName);
  const binName = process.platform === "win32" ? `${toolName}.exe` : toolName;
  const binPath = path.join(toolDir, binName);

  if (fs.existsSync(binPath)) {
    return binPath;
  }

  fs.mkdirSync(toolDir, { recursive: true });
  const archivePath = path.join(toolDir, asset.name);
  const curlCmd = process.platform === "win32" ? "curl.exe" : "curl";
  const tarCmd = process.platform === "win32" ? "tar.exe" : "tar";

  try {
    execFileSync(
      curlCmd,
      [
        "--fail",
        "--silent",
        "--show-error",
        "--location",
        "--proto",
        "=https",
        "--tlsv1.2",
        "--output",
        archivePath,
        asset.url,
      ],
      { stdio: "inherit" }
    );

    const fileBytes = fs.readFileSync(archivePath);
    const actualSha = crypto.createHash("sha256").update(fileBytes).digest("hex");
    if (actualSha !== asset.sha256) {
      throw new Error(
        `SHA-256 mismatch for ${asset.name}: expected ${asset.sha256}, got ${actualSha}`
      );
    }

    const tarArgs = asset.name.endsWith(".tar.gz")
      ? ["-xzf", archivePath, "-C", toolDir]
      : ["-xf", archivePath, "-C", toolDir];
    execFileSync(tarCmd, tarArgs, { stdio: "inherit" });
  } finally {
    fs.rmSync(archivePath, { force: true });
  }

  if (!fs.existsSync(binPath)) {
    throw new Error(`Expected extracted binary at ${binPath}`);
  }

  if (process.platform !== "win32") {
    fs.chmodSync(binPath, 0o755);
  }

  return binPath;
}
