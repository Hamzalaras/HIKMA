import { InlineKeyboard } from 'grammy';
import { POEM_AUDIO_COMPONENTS_IDS } from '../../constants/components.js';

export const buildPoemAudioKeyboard = (poem) => {
    const kb = new InlineKeyboard();

    if (poem.verse_count > 0) {
        kb.text(`${POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_LINES.LABEL} (${poem.verse_count})`, `aud:lines:${poem.id}`);
    }
    if (poem.poet?.id) {
        kb.text(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_POET.LABEL, `aud:poet:${poem.poet.id}`);
    }
    kb.row();

    kb.text(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_POEM.LABEL, `aud:poem:${poem.id}`);
    if (poem.has_explanation) {
        kb.text(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_EXPLANATION.LABEL, `aud:exp:${poem.id}`);
    }
    kb.row();

    kb.text(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_RANDOM.LABEL, 'aud:rand');
    return kb;
};