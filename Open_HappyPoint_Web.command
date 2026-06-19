#!/bin/zsh

set -e

PROJECT_DIR="/Users/dohyunryu/Documents/Codex_Happy_Web_Redesign"
PORT="3001"
URL="http://localhost:${PORT}/#top"

cd "$PROJECT_DIR"

if ! command -v npm >/dev/null 2>&1; then
  echo "npm을 찾을 수 없습니다. Node.js 설치 상태를 확인해주세요."
  read -r "?Enter를 누르면 종료합니다."
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "node_modules가 없어 npm install을 먼저 실행합니다."
  npm install
fi

if lsof -nP -iTCP:${PORT} -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Happy Point 웹사이트가 이미 ${URL}에서 실행 중입니다."
  open "$URL"
  exit 0
fi

echo "Happy Point 웹사이트를 ${URL}에서 시작합니다."
(sleep 3 && open "$URL") &
npm run dev -- --port "$PORT"
