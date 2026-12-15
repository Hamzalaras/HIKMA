import { InlineKeyboard } from 'grammy';
import { appendPageButtons } from './page.keyboard.js';

export const buildPoemsKeyboard = (poemsSlice, sessionId, currentPage, totalPages) => {
    const kb = new InlineKeyboard();

    for (const poem of poemsSlice) {
        const label = `📖 ${poem.name} — ${poem.poet?.name_ar || ''}`.slice(0, 45);
        kb.text(label, `poem:show:${poem.id}`).row();
    }

    appendPageButtons(kb, 'pms', sessionId, currentPage, totalPages);
    return kb;
};