#!/usr/bin/env bash
set -euo pipefail
# Isolated Chicken League backend. Does not touch other services.
echo "Listening ports before install:"
ss -tlnp || true
PORT="${PORT:-2567}"
if ss -tln | grep -q ":${PORT} "; then echo "Port ${PORT} is busy, choose another: PORT=2568 bash install.sh"; exit 1; fi
mkdir -p /opt/chicken-league-server
cp server.mjs package.json /opt/chicken-league-server/
cd /opt/chicken-league-server
command -v node >/dev/null || { echo "Node.js is required"; exit 1; }
npm install --omit=dev
cat > /etc/systemd/system/chicken-league.service <<UNIT
[Unit]
Description=Chicken League realtime server
After=network.target
[Service]
WorkingDirectory=/opt/chicken-league-server
Environment=PORT=${PORT}
ExecStart=$(command -v node) server.mjs
Restart=always
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable --now chicken-league
systemctl --no-pager status chicken-league
echo "Chicken League server running on port ${PORT}"
