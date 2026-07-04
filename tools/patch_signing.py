#!/usr/bin/env python3
"""Patch android/app/build.gradle after `expo prebuild` to add a release
signing config that reads credentials from gradle properties / environment.

Idempotent: running twice does not duplicate the block.
Used by the GitHub Actions workflow. Credentials themselves are never stored
in the repository — only referenced by property name.
"""
import os
import re
import sys

GRADLE = os.path.join("android", "app", "build.gradle")

RELEASE_SIGNING_BLOCK = """
        release {
            if (project.hasProperty('AQUARING_UPLOAD_STORE_FILE')) {
                storeFile file(AQUARING_UPLOAD_STORE_FILE)
                storePassword AQUARING_UPLOAD_STORE_PASSWORD
                keyAlias AQUARING_UPLOAD_KEY_ALIAS
                keyPassword AQUARING_UPLOAD_KEY_PASSWORD
            }
        }
"""


def main():
    if not os.path.exists(GRADLE):
        print(f"ERROR: {GRADLE} not found. Run 'expo prebuild' first.", file=sys.stderr)
        sys.exit(1)

    with open(GRADLE, "r", encoding="utf-8") as f:
        content = f.read()

    if "AQUARING_UPLOAD_STORE_FILE" in content:
        print("Signing config already patched. Skipping.")
        return

    # 1) Insert a 'release' signing config inside signingConfigs { ... }.
    #    We anchor on the generated 'debug {' block's closing brace.
    debug_pattern = re.compile(
        r"(signingConfigs\s*\{.*?debug\s*\{.*?\}\s*)", re.DOTALL
    )
    m = debug_pattern.search(content)
    if not m:
        print("ERROR: could not locate signingConfigs debug block.", file=sys.stderr)
        sys.exit(1)
    content = content[: m.end()] + RELEASE_SIGNING_BLOCK + content[m.end():]

    # 2) Point the release buildType at the release signing config
    #    (Expo defaults it to signingConfigs.debug).
    content = re.sub(
        r"(buildTypes\s*\{.*?release\s*\{[^}]*?signingConfig\s+)signingConfigs\.debug",
        lambda mm: mm.group(1)
        + "project.hasProperty('AQUARING_UPLOAD_STORE_FILE') ? signingConfigs.release : signingConfigs.debug",
        content,
        flags=re.DOTALL,
    )

    with open(GRADLE, "w", encoding="utf-8") as f:
        f.write(content)
    print("Patched android/app/build.gradle with release signing config.")


if __name__ == "__main__":
    main()
