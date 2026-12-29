import { InlineKeyboard } from 'grammy';
import { HELP_SELECTOR_IDS } from '../../constants/components.js';

export const buildHelpKeyboard = (selectedSection = HELP_SELECTOR_IDS.OPTIONS.OVERVIEW.VALUE) => {
    const kb = new InlineKeyboard();
    const options = Object.values(HELP_SELECTOR_IDS.OPTIONS);

    options.forEach((opt, idx) => {
        const isSelected = opt.VALUE === selectedSection;
        const label = isSelected ? `✅ ${opt.LABEL}` : opt.LABEL;
        kb.text(label, isSelected ? 'noop' : `hlp:sec:${opt.VALUE}`);
        if (idx === 0 || idx % 2 === 0) kb.row();
    });

    return kb;
};