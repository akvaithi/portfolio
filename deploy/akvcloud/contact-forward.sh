#!/bin/bash
# Forward new contact-form notes to Synth on this host, which turns each one into a Synth
# message (the dashboard pushes it to Arun's phone) and a note in Notes.
#
# The site appends one JSON line per note to the inbox below; this hands every line it has not
# sent yet to `synth contact`, one call each. Run by portfolio-contact.path when the inbox changes
# and by portfolio-contact.timer as a retry. Synth skips repeats.
set -euo pipefail
ROOT=/srv/fast/apps/portfolio
INBOX=$ROOT/releases/contact-inbox.jsonl
STATE=$ROOT/contact-forwarded       # how many inbox lines have reached Synth
SYNTH=${CONTACT_SYNTH:-/usr/local/bin/synth}

exec 9>"$ROOT/.contact-forward.lock"
flock -n 9 || exit 0
[ -s "$INBOX" ] || exit 0

sent=$(cat "$STATE" 2>/dev/null || echo 0)
total=$(wc -l <"$INBOX")
[ "$total" -lt "$sent" ] && sent=0   # the inbox was emptied: start over (Synth skips repeats)

n=0
while IFS= read -r line; do
	n=$((n + 1))
	[ "$n" -le "$sent" ] && continue
	[ -n "$line" ] || { echo "$n" >"$STATE"; continue; }
	if out=$(printf '%s\n' "$line" | "$SYNTH" contact 2>&1); then
		echo "$n" >"$STATE"
		echo "note $n -> synth: $(tr -d '\n' <<<"$out" | head -c 160)"
	else
		echo "note $n not delivered (will retry): $(tr -d '\n' <<<"$out" | head -c 200)" >&2
		exit 1
	fi
done < <(head -n "$total" "$INBOX")
