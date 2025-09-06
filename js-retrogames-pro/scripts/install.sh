#!/usr/bin/env bash
set -e
[ -f pnpm-lock.yaml ] && pnpm i || npm i
