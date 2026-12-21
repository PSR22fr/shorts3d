#!/bin/bash
cd /c/Users/rauna/Code/shorts3d
until grep -q QUEUE-DONE out/queue10b.log; do sleep 60; done
bash tools/queue.sh "Happytears=Why You Cry When You're Happy" "Chalkboard=Why Nails On A Chalkboard Hurt" "Sleeptalk=Why People Talk In Their Sleep" "Babymem=Why You Can't Remember Being A Baby" "Timefly=Why Time Flies When You're Having Fun" "Laugh=Why Laughs Are Contagious" "Cramp=Why You Get Leg Cramps At Night" "Rubeyes=Why You See Colors When You Rub Your Eyes" > out/queue8.log 2>&1
