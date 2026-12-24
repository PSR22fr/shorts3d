# source this: one preview at a time on this PC (7.7 GB RAM)
L=/c/Users/rauna/Code/shorts3d/out/pvlock; n=0
until mkdir "$L" 2>/dev/null; do n=$((n+1)); [ $n -gt 100 ] && { echo "preview still busy, try again"; exit 3; }; [ -n "$(find "$L" -maxdepth 0 -mmin +6 2>/dev/null)" ] && rmdir "$L" 2>/dev/null; sleep 5; done
trap 'rmdir "$L" 2>/dev/null' EXIT
