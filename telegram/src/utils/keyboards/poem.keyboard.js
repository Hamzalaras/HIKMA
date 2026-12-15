import { InlineKeyboard } from 'grammy';
import { POEM_COMPONENTS_IDS } from '../../constants/components.js';

export const buildPoemKeyboard = (poem) => {
    const kb = new InlineKeyboard();

    if (poem.verse_count > 0) {
        kb.text(`${POEM_COMPONENTS_IDS.POEM_LINES.LABEL} (${poem.verse_count})`, `poem:lines:${poem.id}`);
    }
    if (poem.poet?.id) {
        kb.text(POEM_COMPONENTS_IDS.POEM_POET.LABEL, `poem:poet:${poem.poet.id}`);
    }
    kb.row();

    if (poem.has_audio) {
        kb.text(POEM_COMPONENTS_IDS.POEM_AUDIO.LABEL, `poem:aud:${poem.id}`);
    }
    if (poem.has_explanation) {
        kb.text(POEM_COMPONENTS_IDS.POEM_EXPLANATION.LABEL, `poem:exp:${poem.id}`);
    }
    if (poem.has_audio || poem.has_explanation) {
        kb.row();
    }

    kb.text(POEM_COMPONENTS_IDS.POEM_RANDOM.LABEL, 'poem:rand');
    return kb;
};