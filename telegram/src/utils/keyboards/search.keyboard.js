import { InlineKeyboard } from 'grammy';
import { appendPageButtons } from './page.keyboard.js';

const ITEM_ACTION_PREFIX = {
    poets: 'srch:poet',
    poems: 'srch:poem',
    lines: 'srch:line',
};

export const buildSearchKeyboard = (slice, searchIn, sessionId, currentPage, totalPages) => {
    const kb = new InlineKeyboard();
    const actionPrefix = ITEM_ACTION_PREFIX[searchIn] ?? 'srch:poem';

    for (const item of slice) {
        const rawText = (item.name_ar || item.name || item.verse || '')
            .replace(/\s+/g, ' ')
            .trim();
        const label = `🔹 ${rawText}`.slice(0, 45);
        kb.text(label, `${actionPrefix}:${item.id}`).row();
    }

    appendPageButtons(kb, 'srch', sessionId, currentPage, totalPages);
    return kb;
};