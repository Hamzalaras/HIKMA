import { InlineKeyboard } from 'grammy';
import { POET_COMPONENTS_IDS } from '../../constants/components.js';

export const buildPoetKeyboard = (poet) => {
    const kb = new InlineKeyboard();
    const hasPoems = Number(poet.poem_count) > 0;

    if (hasPoems) {
        kb.text(`${POET_COMPONENTS_IDS.POET_POEMS.LABEL} (${poet.poem_count})`, `poet:poems:${poet.id}`)
          .text(POET_COMPONENTS_IDS.POET_LINES.LABEL, `poet:lines:${poet.id}`)
          .row();
    }

    kb.text(POET_COMPONENTS_IDS.POET_RANDOM.LABEL, 'poet:rand');
    return kb;
};