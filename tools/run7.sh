#!/bin/bash
cd /c/Users/rauna/Code/shorts3d
until grep -q QUEUE-DONE out/queue8.log 2>/dev/null; do sleep 60; done
bash tools/queue.sh "Carsick=Why Reading In The Car Makes You Sick" "Voicecrack=Why Your Voice Cracks" "Shower=Why You Get Ideas In The Shower" "Lint=Why Your Belly Button Gets Lint" "Legbounce=Why Your Leg Bounces When You're Nervous" "Ring=Why Your Ears Ring After A Concert" "Lips=Why Your Lips Get Chapped In Winter" > out/queue7.log 2>&1
