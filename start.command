#!/bin/bash
cd "$(dirname "$0")"
echo "김해 율하 도서관 바이브 코딩 쇼케이스 서버를 시작합니다..."
open "http://localhost:3000" >/dev/null 2>&1 &
node server.js
