/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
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
