import { InlineKeyboard } from 'grammy';
import { LINE_COMPONENTS_IDS } from '../../constants/components.js';

export const buildSingleLineKeyboard = (line) => {
    const kb = new InlineKeyboard();

    if (line.poem?.id) {
        kb.text(LINE_COMPONENTS_IDS.LINE_POEM.LABEL, `line:poem:${line.poem.id}`);
    }
    if (line.poet?.id) {
        kb.text(LINE_COMPONENTS_IDS.LINE_POET.LABEL, `line:poet:${line.poet.id}`);
    }
    kb.row();

    kb.text(LINE_COMPONENTS_IDS.LINE_RANDOM.LABEL, 'line:rand');
    return kb;
};