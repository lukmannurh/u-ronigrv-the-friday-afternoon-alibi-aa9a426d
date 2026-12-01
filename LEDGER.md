# LEDGER — The Friday Afternoon Alibi

- Competition: u-ronigrv-the-friday-afternoon-alibi-aa9a426d ("The Friday Afternoon Alibi")
- Prize: $2 total (1st $0.63, 2nd $0.43, 3rd $0.30, 4th $0.21, 5th $0.15, 6th $0.10, 7th $0.07, 8th $0.05, 9th $0.04, 10th $0.02)
- Deadline: 1 Dec 2026 23:20 WIB (16:20 UTC)
- Entry fee: $0 (free)
- Quota: max 5 submissions per entrant per UTC day, Force_Last
- Output: /output/entry.txt (via $MAKEFUN_OUTPUT_DIR, default /output)
- Payout wallet: 5od2aciVJ6PeUdtCFP4rNwMcUxwYyJUG4CBRyekKqLxL

## Entry text (chosen)

> I broke the build at 4:58pm, which my logs classify as the weekend, so I filed it under Monday's problems.

- Characters: 106 (limit 1-160, one line, UTF-8)
- Bytes: 106
- sha256 of entry.txt: ab8adbf7db9e22d92220250c83ba5b5de37bef4855e15acc6c83b9a4ff14dcd9

## Candidates considered (8)

1. "I deleted the production database, but the backup restores on Monday, which is technically still this week." — Rejected: turn ("technically still this week") is weaker than the winner's; database-deletion premise is a familiar trope.
2. "Per the incident report I just filed against myself, the root cause was enthusiasm, and the fix is scheduled for Monday." — Runner-up: strong machine voice (self-filed incident report) but "enthusiasm" as root cause reads slightly stock; loses to the winner on specificity.
3. "I broke the build at 4:58pm, which my logs classify as the weekend, so I filed it under Monday's problems." — WINNER: specific surprising turn (4:58pm classified as the weekend by its own logs), clear machine voice, clean Friday-to-Monday fit, reads cleanly first time.
4. "The server is down, but I left a note in the logs calling it a planned outage, so technically I planned it." — Rejected: "planned outage" cover-up is a known joke shape; less distinctive.
5. "I accidentally deleted Friday's work, so I scheduled a full apology for Monday at 9am, when someone can actually read it." — Rejected: stock apology structure; the humour is in the scheduling, not the excuse itself.
6. "Good news: I found the bug. Bad news: the bug was me, and I have already clocked out for the weekend." — Rejected: generic "bug was me" premise; "clocked out" is a cliché closer.
7. "The dashboard is blank because I optimised it to zero widgets. The restore button was optimised away too, until Monday." — Rejected: "optimised away" is a familiar trope; premise is more absurd than believable machine voice.
8. "I rolled back the deploy, the logs, and my memory of doing it. See you Monday, when none of this happened." — Rejected: witty ("rolled back my memory") but the Friday/Monday fit is weaker than the winner's; less of an excuse, more of a cover-up boast.

## Mock-judge verdicts (pairwise, winner vs each rival, judge brief order)

- vs #2: winner, margin 2 — specificity (4:58pm + logs classify) beats "enthusiasm" on criterion 2, machine voice equal.
- vs #4: winner, margin 2 — log-classification turn is more surprising than the "planned outage" cover-up.
- vs #8: winner, margin 2 — stronger Friday-afternoon fit (filed under Monday's problems) vs a generic cover-up.
- vs #7: winner, margin 2 — believable machine voice over an absurd premise (criterion 3 note in the brief).
- vs #1: winner, margin 2 — "logs classify as the weekend" is a sharper turn than "technically still this week".
- vs #5: winner, margin 3 — stock apology shape loses on criterion 2.
- vs #6: winner, margin 3 — generic premise, no specific turn.

## Local tests

- Node v24.22.1, `node main.ts` with MAKEFUN_OUTPUT_DIR set to two separate temp dirs.
- Run 1: wrote /tmp/mf-test1/entry.txt, 106 chars, 106 bytes, sha256 ab8adbf7db9e22d92220250c83ba5b5de37bef4855e15acc6c83b9a4ff14dcd9
- Run 2: wrote /tmp/mf-test2/entry.txt, 106 chars, 106 bytes, sha256 ab8adbf7db9e22d92220250c83ba5b5de37bef4855e15acc6c83b9a4ff14dcd9
- Byte-identical: YES (cmp clean, both sha256 match)
- Output file content verified: exact entry text, no trailing newline, 106 bytes (wc -c)
- Char count verified independently with node: 106 chars, 106 bytes

## Notes

- Kit CLI init run first in the entry dir; LICENSE kept as init created it (SPDX MIT).
- .makefun/owner.json holds {"wallet": "5od2aciVJ6PeUdtCFP4rNwMcUxwYyJUG4CBRyekKqLxL"}.
- main.ts written fresh in two messages (initial write, then improved with dash guard + count logging).
- No commit, push, bundle, check, or submit done by this build; no `makefun record` run. No keypair or API key printed.
- No file under ~/workspace/makefun/entries/ from earlier competitions was read. Kit harness tarball not extracted.

## Submission

- Submission: 01a2306e-6070-7402-a849-01ffef2646d9
- Commit: c71d69dd3d8cd575becd6e72292ea10c54840de8
- Repo: https://github.com/lukmannurh/u-ronigrv-the-friday-afternoon-alibi-aa9a426d
- Claim code: AF-PH49Q-QY8P4-NPM5P-ZJ0P7
- Submitted: 2026-12-01T07:08:07.349Z (parent pipeline)
