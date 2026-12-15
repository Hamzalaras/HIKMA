import { InlineKeyboard } from 'grammy';
import { POEM_EXPLANATION_COMPONENTS_IDS, POEM_EXPLANATION_SELECTOR_IDS } from '../../constants/components.js';

export const buildPoemExplanationKeyboard = (poem, selectedSection = POEM_EXPLANATION_SELECTOR_IDS.OPTIONS.GENERAL_IDEA.VALUE) => {
    const kb = new InlineKeyboard();
    const options = Object.values(POEM_EXPLANATION_SELECTOR_IDS.OPTIONS);

    options.forEach((opt, idx) => {
        const isSelected = opt.VALUE === selectedSection;
        const label = isSelected ? `✅ ${opt.LABEL}` : opt.LABEL;
        kb.text(label, isSelected ? 'noop' : `exp:sec:${poem.id}:${opt.VALUE}`);
        if (idx === 1 || idx === 3) kb.row();
    });

    if (poem.verse_count > 0) {
        kb.text(`${POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_LINES.LABEL} (${poem.verse_count})`, `exp:lines:${poem.id}`);
    }
    if (poem.poet?.id) {
        kb.text(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_POET.LABEL, `exp:poet:${poem.poet.id}`);
    }
    if (poem.verse_count > 0 || poem.poet?.id) {
        kb.row();
    }

    kb.text(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_POEM.LABEL, `exp:poem:${poem.id}`);
    if (poem.has_audio) {
        kb.text(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_AUDIO.LABEL, `exp:aud:${poem.id}`);
    }
    kb.row();

    kb.text(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_RANDOM.LABEL, 'exp:rand');
    return kb;
};