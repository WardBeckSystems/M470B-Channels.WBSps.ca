/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * CHANNELS (M470B): the bank keys of the CONSOLE on one module.
 *
 * Why: the user asked for it (user, 2026-12-10: "maybe a new module that says - Channels and allows the user to bank
 * over ... all on a module"). One CHANNELS module stands at the right of each FADERS bank, in the space that the rack
 * of ten has after its eight M470F faders.
 *
 * - The banks are sixteen dot-matrix buttons under BANK, two a row, nothing else (user, 2026-12-17: "i would like to
 *   see just 16 dot matrixes as buttons", "no next and back", "BANK BOOM"): the module's own bank lit green, the others
 *   red; a press banks the console; a double-click names the bank. Since 2026-12-20 a bank that a bucket on screen shows
 *   lights in that bucket's domain colour, the others red (user: "a group that is on screen should be colour coded for
 *   what monitor bucket it is in", "Its bucket's domain colour"; setBanksOnScreen). Before: a ring on a red two-row screen with BACK / NEXT (dot-step.ts; user, 2026-12-13: "Make the console
 *   128 channels wide", 16 banks: 1-8 … 121-128). The screen shows the module's own bank and its name; a click on it
 *   gives the whole list, a pick banks the console. Before 2026-12-14 it was one latching key per bank (six).
 * - A key banks the console. The switcher (src/app/lower-unit-switcher.ts, 'xtm-console-bank') turns each rack that
 *   shows FADER ROUTE, FADERS or the CONSOLE equaliser to that bank. Thus the routing stays above its faders.
 * - The FADER ROUTE and CONSOLE equaliser racks show the view keys of the console below the banks (consoleViews). On the equaliser
 *   rack, the module stands after the eight equalizers (user, 2026-12-12: "when in console mode, I would like to see
 *   `the channel and eq selectors with the EQ as well"`).
 *
 * This file draws each CHANNELS module, and each one banks the same console. Used by: SUB MODULE - Faders.WBSps.ca/web/index.ts
 * and console-inserts.ts (through src/modules/channels-bank.ts), src/app/lower-unit-switcher.ts.
 */

import { module } from '../../src/modules/wbs-module';
import { CHANNELS } from '../../src/modules/console-size';
import { dotName, inkOf } from '../../src/views/xtm/lib/dot-name';
import { escapeMarkup } from '../../src/core/escape-markup';
import { pinnedChannels } from '../../src/core/pinned-strips';

/** The number of channels in a bank: one rack of eight. Why: the banks, the racks and the switcher count in eights. */
export const BANK = 8;
/** The number of banks of the console. Why: the module shows one key for each bank. */
export const BANKS = Math.ceil(CHANNELS / BANK);
/** Gives the label of bank `b`: "1-8", "9-16" … "121-128". Why: the keys and the footer bar show this label. */
export const bankLabel = (bank: number): string => `${bank * BANK + 1}-${Math.min((bank + 1) * BANK, CHANNELS)}`;
/** The localStorage key of the user's bank names: { "<bank>": "NAME" } (so in the whole-console .WBS too). */
const NAMES_KEY = 'xtm.banks.names';
/** Reads the user's bank names. */
function bankNames(): Record<string, string> {
  try { const saved = JSON.parse(localStorage.getItem(NAMES_KEY) || '{}'); return saved && typeof saved === 'object' ? saved : {}; } catch { return {}; }
}
/** Gives the user's name of bank `b` ("" for none). */
export const bankName = (bank: number): string => bankNames()[String(bank)] ?? '';
/** Gives the key label of bank `b`: its channels, then the user's name after them ("9-16 DRUMS"). */
export const bankKeyLabel = (bank: number): string => { const name = bankName(bank); return name ? `${bankLabel(bank)} ${name}` : bankLabel(bank); };
/** Sets the user's name of bank `b` ("" takes it off). */
function setBankName(bank: number, name: string): void {
  const all = bankNames();
  const cleaned = name.trim().toUpperCase().slice(0, 12);
  if (cleaned) all[String(bank)] = cleaned; else delete all[String(bank)];
  try { if (Object.keys(all).length) localStorage.setItem(NAMES_KEY, JSON.stringify(all)); else localStorage.removeItem(NAMES_KEY); } catch { /* private window */ }
}

/** Gives the label of `per` banks from bank `b`: "1-24" (one bank: bankLabel). Why: a wide rack holds more banks than one. */
export const banksLabel = (bank: number, per = 1): string => `${bank * BANK + 1}-${Math.min((bank + per) * BANK, CHANNELS)}`;
/**
 * Double-click a bank button: rename the bank in place (user, 2026-12-14: "double clicking one of these should start
 * renaming it"). Enter or
 * leaving keeps it, Escape key gives up, an empty name takes it off. Every CHANNELS module shows it at once.
 */
function renameOnDoubleClick(mouseEvent: MouseEvent): void {
  const key = (mouseEvent.target as HTMLElement).closest<HTMLElement>('.mf-banks .mf-bank-dm');
  if (!key || key.querySelector('input')) return;
  mouseEvent.preventDefault();
  mouseEvent.stopPropagation();
  const bank = +key.dataset.bankKey!;
  const was = key.innerHTML;
  key.innerHTML = `<input class="mf-bank-edit" maxlength="12" spellcheck="false" aria-label="Name of bank ${bankLabel(bank)}">`;
  const box = key.querySelector<HTMLInputElement>('input')!;
  box.value = bankName(bank);
  for (const eventName of ['click', 'dblclick', 'pointerdown'] as const) box.addEventListener(eventName, (event) => event.stopPropagation());
  let done = false;
  const end = (keep: boolean) => {
    if (done) return;
    done = true;
    if (keep) setBankName(bank, box.value);
    key.innerHTML = was;
    // every M470B at once
    document.querySelectorAll<HTMLElement>('.mf-banks .mf-bank-dm').forEach((button) => {
      const banks = button.closest<HTMLElement>('.mf-banks')!;
      button.outerHTML = bankDot(+button.dataset.bankKey!, +banks.dataset.mfBank!, +(banks.dataset.mfPer || 1));
    });
    window.dispatchEvent(new CustomEvent('xtm-bank-names'));
  };
  box.addEventListener('keydown', (keyEvent) => { keyEvent.stopPropagation(); if (keyEvent.key === 'Enter') end(true); else if (keyEvent.key === 'Escape') end(false); });
  box.addEventListener('blur', () => end(true));
  box.focus();
}
if (typeof document !== 'undefined') document.addEventListener('dblclick', renameOnDoubleClick, true);

/**
 * Gives the banks that one row of a rack `across` modules wide holds: its strips, one blank, then the CHANNELS module
 * (user, 2026-12-14: "fill it with the others", "the grouping modules should follow with a space between"). A rack of
 * ten: one bank (8 + 1 + 1).
 */
export const banksPerRow = (across: number): number => Math.max(1, Math.min(BANKS, Math.floor((across - 2) / BANK)));
/** The blank between a row's strips and its CHANNELS module: a plate the size of one module (not a rack-ratio blank). */
export const GAP_HTML = '<div class="wbs-mod rack-gap" aria-hidden="true"><div class="wbs-mod-top"><span></span><i class="wbs-screw"></i><span></span></div></div>';

/** Gives the bank of channel `channelNumber` (0: 1-8). Why: the faders and the equaliser racks find the bank of a channel. */
export const bankOf = (channelNumber: number): number => Math.floor((channelNumber - 1) / BANK);

/**
 * Gives the HTML (HyperText Markup Language) of the CHANNELS module of bank `bank`, with the key of that bank lit.
 *
 * `sends`: the module stands in the auxiliary sends bucket, so its SENDS key is lit.
 * `views`: the view keys of the rack below the banks. On the FADER ROUTE rack, ROUTE is lit (user, 2026-12-10: "the
 * `top row … then be buttons for routing, for eq"`).
 *
 * Why: the FADERS, FADER ROUTE and CONSOLE equaliser racks each draw this module beside their bank.
 */
export function channelsHtml(bank: number, views: { label: string; title: string; on: boolean; to: string }[] = [], per = 1, sends = false): string {
  return module({
    model: 'M470B',
    does: 'CHANNELS',
    className: 'mf-banks',
    attributes: { 'data-mf-bank': bank, ...(per > 1 ? { 'data-mf-per': per } : {}), 'aria-label': `CHANNELS: ${banksLabel(bank, per)}` },
    body: bankDots(bank, per),
    groups: [...(views.length ? [{
      columns: 1,
      keys: views.map((view) => ({ label: view.label, title: view.title, on: view.on, attributes: { 'data-rack-to': view.to } })),
    }] : []), {
      // PIN (XTM #441): lit while any strip is pinned in this window; it opens the list of the Faders module (pin-menu.ts)
      columns: 2,
      keys: [
        { label: 'PIN', title: 'PIN: keep one to four strips beside the console while the banks change', on: pinnedChannels().length > 0, attributes: { 'data-pin-menu': '', 'aria-haspopup': 'listbox' } },
        // SENDS (XTM #431): lit on the auxiliary sends bucket, where a push gives the bucket back what it showed
        { label: 'SENDS', title: sends ? 'SENDS: back to what this bucket showed before the send faders' : 'SENDS: the sends to one auxiliary bus on faders (AUX SENDS); the channel faders stay', on: sends, attributes: { 'data-auxiliary-sends': '' } },
      ],
    }],
  });
}

/** The columns of a bank's dot screen: "121-128" (or the bank's name, its first seven letters). */
const DOT_COLUMNS = 7;

/**
 * The banks on screen now, each with the domain of the bucket that shows it (src/core/domains.ts), the first bucket
 * first. Set by the switcher (src/app/lower-unit-switcher.ts) each time the buckets on screen change.
 *
 * Why: user, 2026-12-20: "a group that is on screen should be colour coded for what monitor bucket it is in", "Its
 * bucket's domain colour": several buckets showing different banks light their keys in several colours.
 */
let banksOnScreen = new Map<number, string>();

/**
 * Sets the banks on screen (bank → the domain of its bucket) and draws every bank key again in its colour.
 * Why: user, 2026-12-20: "a group that is on screen should be colour coded for what monitor bucket it is in".
 */
export function setBanksOnScreen(shown: Map<number, string>): void {
  const same = shown.size === banksOnScreen.size && [...shown].every(([bank, domain]) => banksOnScreen.get(bank) === domain);
  if (same) return;
  banksOnScreen = new Map(shown);
  if (typeof document === 'undefined') return;
  // other faces that number channels (the M524A glass) colour the same banks, without importing this module
  window.dispatchEvent(new CustomEvent('xtm-banks-on-screen', { detail: new Map([...shown].map(([bank, domain]) => [bank, { domain, ink: inkOf(`domain:${domain}`)[0] }])) }));
  document.querySelectorAll<HTMLElement>('.mf-banks .mf-bank-dm').forEach((button) => {
    if (button.querySelector('input')) return; // a name being typed: its key is drawn again when the typing ends
    const banks = button.closest<HTMLElement>('.mf-banks')!;
    button.outerHTML = bankDot(+button.dataset.bankKey!, +banks.dataset.mfBank!, +(banks.dataset.mfPer || 1));
  });
}

/** The banks that no show on the air uses and nothing is routed to. */
let banksAvailable = new Set<number>();

/** Sets the AVAILABLE banks and draws every bank key again. Why: the key of an unused bank says it is free. */
export function setBanksAvailable(banks: Set<number>): void {
  if (banks.size === banksAvailable.size && [...banks].every((bank) => banksAvailable.has(bank))) return;
  banksAvailable = new Set(banks);
  if (typeof document === 'undefined') return;
  document.querySelectorAll<HTMLElement>('.mf-banks .mf-bank-dm').forEach((button) => {
    if (button.querySelector('input')) return;
    const banksModule = button.closest<HTMLElement>('.mf-banks')!;
    button.outerHTML = bankDot(+button.dataset.bankKey!, +banksModule.dataset.mfBank!, +(banksModule.dataset.mfPer || 1));
  });
}

/**
 * Gives the domain of the bucket on screen that shows any of the `per` banks from bank `first`, or '' when none shows.
 * Why: user, 2026-12-20: a bank on screen lights in "Its bucket's domain colour"; the others stay red.
 */
const domainOnScreen = (first: number, per: number): string => {
  for (let bank = first; bank < first + per; bank++) { const domain = banksOnScreen.get(bank); if (domain) return domain; }
  return '';
};

/**
 * Gives the dot-matrix button of bank `b`: its channels, or its name when it has one; lit in the domain colour of the
 * bucket on screen that shows it, red when no bucket on screen shows it (user, 2026-12-20: "a group that is on screen
 * should be colour coded for what monitor bucket it is in", "Its bucket's domain colour"; before: green for the
 * module's own bank). The module's own bank (`bank`) keeps its ring. A press banks the console (`data-bank-key`, bankClick).
 */
function bankDot(shown: number, bank: number, per = 1): string {
  const label = banksLabel(shown, per), name = bankName(shown), on = shown === bank, domain = domainOnScreen(shown, per);
  const ink = domain ? inkOf(`domain:${domain}`)[0] : '';
  const free = Array.from({ length: per }, (_, step) => shown + step).every((each) => banksAvailable.has(each));
  return `<button type="button" class="mf-bank-dm${free ? ' mf-bank-available' : ''}${on ? ' on' : ''}${domain ? ' mf-bank-shown' : ''}" data-bank-key="${shown}" aria-pressed="${on}"${domain ? ` data-bank-domain="${domain}" style="--bank-ink:${ink}"` : ''} title="CHANNELS ${label}${name ? ` ${escapeMarkup(name)}` : ''}${free ? ': AVAILABLE, no show uses them and nothing is routed to them' : ''}${domain ? `: on screen in a ${domain} bucket` : ': not on screen'} (press: the console buckets to these channels; double-click: name it)">${dotName(name || label, DOT_COLUMNS, '', domain ? `domain:${domain}` : 'red')}</button>`;
}
/** Gives BANK and the sixteen bank buttons (`per` banks each on a wide rack), two a row. */
const bankDots = (bank: number, per = 1): string =>
  `<div class="wbs-mod-grp mf-bank-grp" data-title="BANK" role="group" aria-label="BANK"><div class="mf-bank-dots">${Array.from({ length: Math.ceil(BANKS / per) }, (_, dotIndex) => bankDot(dotIndex * per, bank, per)).join('')}</div></div>`;

/** One rack of the console: the routing, the equalizers or the faders. Why: the view keys turn a rack to one of these. */
export type ConsoleView = 'fadersroute' | 'consoleeq' | 'faders' | 'auxiliarysends';

/**
 * Gives the view keys of the console below the banks: `ROUTE · EQ · FADER`, with the key of the rack `on` lit.
 *
 * Why: the user asked for the FADER key (user, 2026-12-10: "this is missing the FADER in the M470B").
 */
export const consoleViews = (on: ConsoleView) => ([
  ['ROUTE', 'ROUTE: this bucket, the bank routing (M470R)', 'fadersroute'],
  ['EQ', 'EQ: this bucket, the bank equalizers', 'consoleeq'],
  ['FADER', 'FADER: this bucket, the bank faders (M470F)', 'faders'],
] as const).map(([label, title, to]) => ({ label, title, on: to === on, to }));

/**
 * Handles a click on a CHANNELS module in the rack that shows `from`. A bank key banks the console. A view key turns
 * the rack. Returns true when the click is handled.
 *
 * Why: the FADER ROUTE and CONSOLE equaliser racks use the same click handler.
 */
export function channelsClick(clickEvent: Event, from: string): boolean {
  if (bankClick(clickEvent) || pinClick(clickEvent) || sendsClick(clickEvent, from)) return true;
  const bankAttribute = (clickEvent.target as HTMLElement).closest<HTMLElement>('.mf-banks')?.dataset.mfBank;
  return bankAttribute !== undefined && viewKeyClick(clickEvent, from, +bankAttribute);
}

/**
 * Handles a click on a CHANNELS view key: the rack of the key turns to that view, at the same bank. Returns true when
 * the click is handled.
 *
 * Why: the switcher swaps the rack when it gets 'xtm-rack-swap'.
 */
export function viewKeyClick(clickEvent: Event, from: string, bank: number): boolean {
  const key = (clickEvent.target as HTMLElement).closest<HTMLElement>('.mf-banks [data-rack-to]');
  if (!key) return false;
  clickEvent.stopPropagation();
  const to = key.dataset.rackTo!;
  if (to !== from) window.dispatchEvent(new CustomEvent('xtm-rack-swap', { detail: { from, to, page: bank } }));
  return true;
}

/**
 * Handles a click on the SENDS key of a CHANNELS module: it sends `xtm-auxiliary-sends` with the view of the rack and the
 * module's bank. Gives true when the click was on that key.
 *
 * Why: the switcher picks the bucket that turns to the auxiliary sends (src/app/switcher/auxiliary-sends.ts). The key is not a
 * `data-rack-to` key: a paired FADERS rack swallows those (XTM (Ward-Beck XTM console) #431).
 */
export function sendsClick(clickEvent: Event, from: string): boolean {
  const key = (clickEvent.target as HTMLElement).closest<HTMLElement>('.mf-banks [data-auxiliary-sends]');
  if (!key) return false;
  clickEvent.stopPropagation();
  window.dispatchEvent(new CustomEvent('xtm-auxiliary-sends', { detail: { from, bank: +(key.closest<HTMLElement>('.mf-banks')!.dataset.mfBank ?? 0) } }));
  return true;
}

/**
 * Handles a click on the PIN key of a CHANNELS module: it sends `xtm-pin-menu` with the key, the module's first bank and
 * the banks it shows. Gives true when the click was on that key.
 *
 * Why: the list has the names of the channels, which the Faders module knows (its pin-menu.ts opens it); this module
 * knows only the banks (XTM (Ward-Beck XTM console) #441).
 */
export function pinClick(clickEvent: Event): boolean {
  const key = (clickEvent.target as HTMLElement).closest<HTMLElement>('.mf-banks [data-pin-menu]');
  if (!key) return false;
  clickEvent.stopPropagation();
  const banks = key.closest<HTMLElement>('.mf-banks')!;
  window.dispatchEvent(new CustomEvent('xtm-pin-menu', { detail: { anchor: key, bank: +(banks.dataset.mfBank ?? 0), per: +(banks.dataset.mfPer || 1) } }));
  return true;
}

/**
 * Banks the console: each rack that shows FADER ROUTE or FADERS turns to bank `b`.
 *
 * Why: the bank keys of the module and of the footer bar use it. The switcher gets 'xtm-console-bank'.
 */
export function bankTo(bank: number): void {
  window.dispatchEvent(new CustomEvent('xtm-console-bank', { detail: { bank: Math.max(0, Math.min(BANKS - 1, bank)) } }));
}

/** Handles a click on a CHANNELS bank key: it banks the console. Returns true when the click is handled. Why: channelsClick uses it. */
export function bankClick(clickEvent: Event): boolean {
  const key = (clickEvent.target as HTMLElement).closest<HTMLElement>('.mf-banks [data-bank-key]');
  if (!key) return false;
  clickEvent.stopPropagation();
  bankTo(+key.dataset.bankKey!);
  return true;
}
