#!/bin/bash
# bash team/props.sh <out name> <prop> <prop=text> ... : draws props on a labelled sheet -> out/team/<name>.jpg (waits its turn)
cd /c/Users/rauna/Code/shorts3d; . team/lock.sh; mkdir -p out/team; o=$1; shift; node tools/props.mjs out/team/$o.jpg "$@"
