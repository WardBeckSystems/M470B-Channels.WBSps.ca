# CHANNELS (M470B): the bank keys of the console

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **M470B Channels Module** | THE BANK KEYS OF THE CONSOLE | [#faders](https://xtm.wbsps.ca/#faders) | new; from [M470](https://github.com/WardBeckSystems/MODULES.INPUT-PRE-AMPS.M470-Input-Module) | [web](https://github.com/WardBeckSystems/M470B-Channels.WBSps.ca/tree/main/web) |
<!-- /made:top -->

Channels.WBSps.ca holds the CHANNELS module (M470B) of the Ward-Beck XTM. The module banks the CONSOLE.

- The XTM shows it at the right of each FADERS bank, in the space that the bucket of ten has after its eight M470F
  faders. The FADER ROUTE and CONSOLE EQ buckets show it too.
- It has no Tap code. Banking changes only what the screen shows. Nothing goes to the Tap.
- The user asked for it (user, 2026-12-10: "maybe a new module that says - Channels and allows the user to bank over
  ... all on a module").
- A wide bucket holds more banks in one row (`banksPerRow`; user, 2026-12-14: "fill it with the others"): their strips,
  one blank plate (`GAP_HTML`), then one CHANNELS module for the row. Each of its keys then holds the channels of
  one row (for example 1-16).

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

### M470B Channels Module

#### What it is for

The M470B selects which eight of the 128 channels the console buckets show. Use it to go to another group of channels, and to give each group a name.

#### How it works

A group of eight channels is a bank. One push moves the routing, the equalizers and the faders to the same bank, so a channel always stays in its own column. The key of a bank on the screen has the colour of its bucket. The other keys are red. A ring shows the bank of this bucket. The module changes only what you see: the sound of all 128 channels continues.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **1-8 to 121-128** | Move the console buckets to that bank. In a wide bucket one key holds more than one bank. A double-click lets you write a name of 12 characters at most; the key shows the first 7. |
| 2 | **ROUTE** | Turns this bucket to the routing face of the same bank. |
| 3 | **EQ** | Turns this bucket to the equalizers of the same bank. |
| 4 | **FADER** | Turns this bucket to the faders of the same bank. The key of the view that you see is lit. |
| 5 | **PIN** | Opens a list of the pinned strips and of the channels of this bank. A touch pins a channel or lets it go. It is lit while a strip is pinned. With four pinned, the other lines read FULL. |
| 6 | **SENDS** | Opens the AUX SENDS bucket: the sends to one auxiliary bus on faders. With two buckets, FADERS stays and the other bucket turns. On the AUX SENDS bucket the key is lit, and a push gives the bucket back. |

#### How to go to channels 9 to 16

1. Push the key 9-16.
2. Look at the numbers of the strips.

**Result:** The strips show channels 9 to 16, and the key has the colour of the bucket.

#### How to give a bank a name

1. Double-click the key of the bank.
2. Write a name, such as BAND.
3. Push Enter to keep it, or Escape to cancel.

**Result:** The key shows the name in place of the numbers.

#### How to remove the name of a bank

1. Double-click the key with the name.
2. Delete all the letters.
3. Push Enter.

**Result:** The key shows its channel numbers again.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| A fader that you need is not on the screen. | The bucket shows another bank. | Push the bank key that has the number of the channel. |
| ROUTE or FADER does not turn the bucket. | The routing and the faders are already on the screen together. | Look at the other bucket: it shows that view. |
| The names of the banks are not there on another computer. | Each browser keeps its own names. | Write the names again on that computer. |

#### Good to know

- A key that shows AVAILABLE is a bank that no show uses and that has no source.
- The pinned strips stand in the PINS bucket at the right end of the console bucket, and stay while the banks change.
<!-- /made:manual -->

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the M470B Channels Module" height="560">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The whole bucket: FADERS in the XTM" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the model number M470B for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#faders](https://xtm.wbsps.ca/#faders).

The steps of each job are in the [Manual](#manual).
<!-- /made:use -->

The console has 128 channels, and a bucket shows eight of them. The M470B picks which eight. The routing, the equalizers
and the faders move together, so a channel always stays below its own routing.

## Controls

| Control | What it does |
|---|---|
| Bank keys (BANK) | Sixteen dot-matrix keys, two in each row: **1-8 · 9-16** and on to **121-128**. A push turns each bucket that shows FADER ROUTE, FADERS or the CONSOLE EQ (equalizer) to that bank. Thus the routing stays above its faders. |
| Key colour | A bank that a bucket on the screen shows has the domain colour of that bucket. Each other bank is red. The bank of this module has a ring. |
| Double-click a key | Write the name of the bank (maximum 12 characters; the key shows the first 7). Enter keeps it. Escape cancels it. An empty name removes it. |
| ROUTE · EQ · FADER | The view keys, only on the FADER ROUTE and CONSOLE EQ buckets, below the bank keys. The key of the bucket is lit. A push turns the bucket to that view, at the same bank. |

The browser keeps the names (`localStorage` key `xtm.banks.names`).

The footer switcher (`src/app/lower-unit-switcher.ts` in the XTM) does the banking. While FADER ROUTE and FADERS are
stacked, the footer bar shows the same banks as keys.

## Ins and outs

<!-- made:io -->
In: nothing; out: nothing.

It runs in the page of the XTM: no engine in the Audio Tap, so no MXL flow of its own.
<!-- /made:io -->

## Hooks and handles

<!-- made:hooks -->
### Face

| Export | File | What it is |
|---|---|---|
| `const BANK` | [web/channels.ts](web/channels.ts) | The number of channels in a bank: one bucket of eight. |
| `const BANKS` | [web/channels.ts](web/channels.ts) | The number of banks of the console. |
| `const bankLabel` | [web/channels.ts](web/channels.ts) | Gives the label of bank `b`: "1-8", "9-16" … "121-128". |
| `const bankName` | [web/channels.ts](web/channels.ts) | Gives the user's name of bank `b` ("" for none). |
| `const bankKeyLabel` | [web/channels.ts](web/channels.ts) | Gives the key label of bank `b`: its channels, then the user's name after them ("9-16 DRUMS"). |
| `const banksLabel` | [web/channels.ts](web/channels.ts) | Gives the label of `per` banks from bank `b`: "1-24" (one bank: bankLabel). |
| `const banksPerRow` | [web/channels.ts](web/channels.ts) | Gives the banks that one row of a bucket `across` modules wide holds: its strips, one blank, then the CHANNELS module. |
| `const GAP_HTML` | [web/channels.ts](web/channels.ts) | The blank between a row's strips and its CHANNELS module: a plate the size of one module (not a bucket-ratio blank). |
| `const bankOf` | [web/channels.ts](web/channels.ts) | Gives the bank of channel `channelNumber` (0: 1-8). |
| `channelsHtml(bank, views, per)` | [web/channels.ts](web/channels.ts) | Gives the HTML (HyperText Markup Language) of the CHANNELS module of bank `bank`, with the key of that bank lit. |
| `setBanksOnScreen(shown)` | [web/channels.ts](web/channels.ts) | Sets the banks on screen (bank → the domain of its bucket) and draws every bank key again in its colour. |
| `const consoleViews` | [web/channels.ts](web/channels.ts) | Gives the view keys of the console below the banks: `ROUTE · EQ · FADER`, with the key of the bucket `on` lit. |
| `channelsClick(clickEvent, from)` | [web/channels.ts](web/channels.ts) | Handles a click on a CHANNELS module in the bucket that shows `from`. |
| `viewKeyClick(clickEvent, from, bank)` | [web/channels.ts](web/channels.ts) | Handles a click on a CHANNELS view key: the bucket of the key turns to that view, at the same bank. |
| `bankTo(bank)` | [web/channels.ts](web/channels.ts) | Banks the console: each bucket that shows FADER ROUTE or FADERS turns to bank `b`. |
| `bankClick(clickEvent)` | [web/channels.ts](web/channels.ts) | Handles a click on a CHANNELS bank key: it banks the console. |

`data-*` handles (the code looks for them): `data-bank-key`, `data-mf-bank`, `data-mf-per`, `data-rack-to`.

`data-*` marks (the face writes them; the XTM's shell or CSS reads them): `data-bank-domain`, `data-title`.
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
The example [docs/example.ts](docs/example.ts):

```ts
/**
 * Puts a CHANNELS module (M470B) on a page and says which bank the user picks.
 * Why: the shortest use of the module outside the console.
 */
import { channelsHtml, channelsClick, bankLabel } from '../web/channels';

/** Shows the module of bank 1-8 in `element`. `picked` gets the channels of each bank that the user picks: "9-16". */
export function showChannels(element: HTMLElement, picked: (channels: string) => void): void {
  element.innerHTML = channelsHtml(0);
  element.addEventListener('click', (clickEvent) => channelsClick(clickEvent, 'faders'));
  window.addEventListener('xtm-console-bank', (bankEvent) => {
    const { bank } = (bankEvent as CustomEvent<{ bank: number }>).detail;
    element.innerHTML = channelsHtml(bank);
    picked(bankLabel(bank));
  });
}
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **As a face**: the XTM mounts this repo as `Channels.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder. The XTM uses it so (`src/app/lower-unit-switcher.ts`):

  ```ts
  import { BANK, BANKS, bankLabel, bankKeyLabel, bankTo, setBanksOnScreen } from '../../Channels.WBSps.ca/web/channels';
  ```
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

`channelsHtml(bank, views)` gives the module as HTML, and `channelsClick` handles its keys. A bank key only sends the
event `xtm-console-bank`, so any page can use the module to pick a group of eight ([docs/example.ts](docs/example.ts)).

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md). From the XTM's folder:

```sh
node tools/module-test.mjs Channels.WBSps.ca
```
<!-- /made:test -->

## API (application programming interface) and MIDI 2.0

This module has no Audio Tap route and no API path. It has no MIDI (Musical Instrument Digital Interface) 2.0
parameters: see [midi/README.md](midi/README.md) and [midi/profile.json](midi/profile.json).

## Install and deploy

The module is part of the XTM. In the XTM, run `npm install` and then `npm run build`. Put the `dist/` folder on your
web server. The Audio Tap download named `-site` also holds the XTM: `bash install.sh --site` installs the two.

## Events

| Event | Sent by | Contents |
|---|---|---|
| `xtm-console-bank` | `bankTo(b)`: a bank key | `{bank}` (0 … 15) |
| `xtm-rack-swap` | a view key | `{from, to, page}`: the view of the bucket, the new view, the bank |
| `xtm-bank-names` | the BANK screen, after a new name | none |

## Files

| File | Job |
|---|---|
| `web/channels.ts` | The module (`channelsHtml(bank, views)`), the view keys (`consoleViews`), the click (`channelsClick`: `bankClick` + `viewKeyClick`) and `bankTo(bank)` |
| `web/channels.css` | The size of the bank keys on the module |
| `module.json` | The card of the module: its name, its guide and where its code is |
| `docs/example.ts` | The shortest use of the module |
| `test/module-test.json` | The checks for `tools/module-test.mjs` (see [TEST.md](TEST.md)) |

The XTM mounts this repo as `Channels.WBSps.ca/`. The FADERS and FADER ROUTE buckets
([Faders.WBSps.ca](https://github.com/WardBeckSystems/M470F-Faders.WBSps.ca), `web/index.ts`) and the CONSOLE EQ bucket
(`web/console-inserts.ts`) draw the module through the XTM shell (`src/modules/channels-bank.ts`). This repo gets the
number of channels through the shell (`src/modules/console-size.ts`), not from Faders.WBSps.ca.

## Licence

Licensed under the Apache License 2.0 (see LICENSE and NOTICE). © 2016 Tony Kuzub, contributor and maintainer.
Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
