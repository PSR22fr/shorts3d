#!/bin/bash
# chain.sh ep... : waits until no auto3.sh runs, then runs auto3.sh for these episodes (one voice pipeline at a time, so git pushes never collide)
cd /c/Users/rauna/Code/shorts3d
until mkdir out/chain.lock 2>/dev/null; do [ -f batch100/STOP ] && exit; sleep 20; done; trap 'rmdir out/chain.lock' EXIT
while ps -ef | grep "batch100/auto3.sh" | grep -qv grep; do [ -f batch100/STOP ] && exit; sleep 20; done
bash batch100/auto3.sh "$@"
