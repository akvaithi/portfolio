#!/bin/bash
# Forward new contact-form notes to Synth on the macOS VM, which turns each one into a Synth
# message (the dashboard pushes it to Arun's phone) and a note in Notes.
#
# The site appends one JSON line per note to the inbox below; this sends every line it has not
# sent yet, one ssh call each, over a key the VM pins to `synth contact` (authorized_keys:
# from="<akvcloud tailnet IP>",command=".../bin/synth contact",restrict). Run by
# portfolio-contact.path when the inbox changes and by portfolio-contact.timer as a retry, so a
# note that arrives while the VM is off goes through once it is back. Synth skips repeats.
set -euo pipefail
ROOT=/srv/fast/apps/portfolio
INBOX=$ROOT/releases/contact-inbox.jsonl
STATE=$ROOT/contact-forwarded       # how many inbox lines have reached Synth
KEY=${CONTACT_SYNTH_KEY:-$HOME/.ssh/id_synth_contact}
VM=${CONTACT_SYNTH_SSH:-akvaithi@100.66.140.123}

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
	if out=$(printf '%s\n' "$line" | ssh -i "$KEY" -o BatchMode=yes -o ConnectTimeout=10 -o ServerAliveInterval=10 "$VM" 2>&1); then
		echo "$n" >"$STATE"
		echo "note $n -> synth: $(tr -d '\n' <<<"$out" | head -c 160)"
	else
		echo "note $n not delivered (will retry): $(tr -d '\n' <<<"$out" | head -c 200)" >&2
		exit 1
	fi
done < <(head -n "$total" "$INBOX")
