# Test: CHANNELS

## Automated test

From a clone of this repository alone: `node test/run.mjs` (it fetches the shell that
[module-interface.json](module-interface.json) names and writes `test/results/`; the guide is "Test a module" in the XTM's
[docs/SDK.md](https://github.com/WardBeckSystems/XTM.WBSps.ca/blob/main/docs/SDK.md#test-a-module)).

Run this command in the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a
submodule):

```sh
node tools/module-test.mjs Channels.WBSps.ca
```

The command uses [test/module-test.json](test/module-test.json). It checks these items:

| Check | What it checks |
|---|---|
| Links | Each link in the Markdown and HTML files of this repo goes to a file that git tracks, and each `#anchor` goes to a heading |
| The XTM, headless, on CONSOLE → FADERS | The `.mf-banks` modules (one CHANNELS module for each bank) with the model M470B. No part goes out of its module. No script error. |

Exit 0: each check passed or was skipped. A failure shows the reason below the summary table. The screenshot is in
the scratch folder.

## Test by hand

Open the XTM in a window that is large enough for two buckets (quadrants, or the APK.audio theme).

1. Put FADERS in one bucket and FADER ROUTE in the other. Make sure that both show the same bank (channels 1-8), and
   that the footer bar shows the bank keys with 1-8 lit.
2. Push 9-16 on the CHANNELS module. Make sure that both buckets turn to channels 9-16, and that 9-16 is lit on the
   module and on the bar.
3. Push 17-24 on the bar. Make sure that both buckets turn to channels 17-24.
4. Select FADER ROUTE 2 in one bucket (the CONSOLE drop-up, Shift + click for the second bucket, or a side panel). Make
   sure that the other bucket goes to FADERS 2.
5. Make the window small (one bucket only). Make sure that the CHANNELS keys still bank the FADERS bucket, and that the
   bar shows no bank keys.

Last test by hand: not recorded.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks each Markdown link on each push, each pull request
and each week (two at a time; a 429 counts as a pass). To check the links to other sites, add `--external` to the
command above.
