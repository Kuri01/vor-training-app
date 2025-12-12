#!/usr/bin/env bash
set -euo pipefail

: "${OPENAI_API_KEY:?Set OPENAI_API_KEY in your env}"

MODEL="gpt-4o-mini-tts"
VOICE="nova"          # one of: alloy, ash, ballad, coral, echo, fable, onyx, nova, sage, shimmer, verse
FORMAT="mp3"
INSTRUCTIONS="Female voice. Exciting, energetic, cheerful. Friendly coach vibe. Clear diction. Medium-fast pace."

OUT_DIR="./vor_trainer_audio_en"
mkdir -p "$OUT_DIR"

declare -a ITEMS=(
#  "session_start__neutral|Session starting... Are you ready?"
#  "session_start__neutral_2|Begin VOR training. Keep your eyes on the target."
#  "session_start__neutral_3|Let's start another session! Don't lose focus on the target!"
#
  "5_sec|Only five seconds left, you can do it!"
  "5_sec_2|Just five more seconds, keep it up!"
  "5_sec_3|Five seconds remaining, stay strong!"
#  "session_start__calm_2|Start the exercise. Keep it controlled."
#
#  "session_start__motivational|Here we go. Stay sharp."
#  "session_start__motivational_2|Training starts now. Let’s focus."
#
#  "1min_left__motivational|One minute left. Stay strong."
#  "1min_left__motivational_2|Sixty seconds to go. Keep moving."
#  "1min_left__calm|One minute remaining. Maintain rhythm."
#  "1min_left__calm_2|Sixty seconds left. Stay consistent."
#
#  "45s_left__motivational|Forty-five seconds left. You’ve got this."
#  "45s_left__motivational_2|Keep pushing. Forty-five seconds."
#  "45s_left__neutral|Forty-five seconds remaining."
#  "45s_left__neutral_2|Forty-five seconds left. Continue."
#
#  "30s_left__motivational|Thirty seconds left. Keep going."
#  "30s_left__motivational_2|Almost there. Thirty seconds."
#  "30s_left__focus|Thirty seconds remaining. Don’t lose your focus."
#  "30s_left__focus_2|Thirty seconds left. Keep your gaze stable."
#
#  "15s_left__encouraging|Fifteen seconds left. Come on."
#  "15s_left__encouraging_2|Almost done. Fifteen seconds."
#  "15s_left__calm|Fifteen seconds remaining."
#  "15s_left__calm_2|Fifteen seconds left. Stay steady."
#
#  "countdown__5_to_1|Five… four… three… two… one…"
#  "countdown__last_5|Last five seconds."
#
#  "session_end__neutral|Session complete."
#  "session_end__neutral_2|Exercise finished."
#  "session_end__recovery|Stop head movement."
#  "session_end__recovery_2|Relax. Take a breath."
#  "session_end__positive|Well done."
#  "session_end__positive_2|Good work. Training complete."
#  "session_end__positive_3|Nice job. You can rest now."
#
#  "correction__refocus|Refocus your gaze."
#  "correction__stabilize|Stabilize your vision."
#  "correction__control|Control the movement."
#  "correction__slow_down|Slow it down."
#  "correction__reduce_speed|Reduce speed."
#  "correction__speed_up|Increase speed slightly."
#  "correction__speed_up_2|Move a bit faster."
)

for item in "${ITEMS[@]}"; do
  key="${item%%|*}"
  text="${item#*|}"
  out="$OUT_DIR/${key}.${FORMAT}"

  curl -sS https://api.openai.com/v1/audio/speech \
    -H "Authorization: Bearer $OPENAI_API_KEY" \
    -H "Content-Type: application/json" \
    -d "$(jq -n \
      --arg model "$MODEL" \
      --arg voice "$VOICE" \
      --arg format "$FORMAT" \
      --arg instructions "$INSTRUCTIONS" \
      --arg input "$text" \
      '{model:$model, voice:$voice, format:$format, instructions:$instructions, input:$input}')" \
    --output "$out"

  echo "Wrote: $out"
done