#!/bin/bash
# bash batch100/voices.sh ep1 ep2 ... : makes the missing voices, skips finished ones, tries a failed one twice
cd "$(dirname "$0")/.."; export WHISPER=whisper-large-v3-turbo PYTHONIOENCODING=utf8
for e in "$@"; do [ -s src/words-$e.json ] && { echo "$e done already"; continue; }
  for t in 1 2; do [ $t = 2 ] && export WHISPER=whisper-large-v3 || export WHISPER=whisper-large-v3-turbo   # each model has its own free daily limit
    if [ -s episodes/$e/voice.wav ]; then python tools/voice.py $e --align > out/voice-$e.log 2>&1; else python tools/voice.py $e > out/voice-$e.log 2>&1; fi
    [ -s src/words-$e.json ] && break; sleep 25; done
  [ -s src/words-$e.json ] && echo "$e OK $(grep -E '^DUR|^unmatched' out/voice-$e.log | tr '\n' ' ')" || echo "$e FAILED $(grep -oE '^gemini[^ ]* [0-9]+|Error.*' out/voice-$e.log | tr '\n' ' ' | cut -c1-300)"
  sleep 12
done; echo VOICES-DONE
