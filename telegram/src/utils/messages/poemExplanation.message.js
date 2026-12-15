import { EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';
import { POEM_EXPLANATION_SELECTOR_IDS } from '../../constants/components.js';
import { escapeHtml } from '../html.js';

const { OPTIONS } = POEM_EXPLANATION_SELECTOR_IDS;

export const buildPoemExplanationMessage = (poem, explanation, section = OPTIONS.GENERAL_IDEA.VALUE) => {
    const poetName = escapeHtml(poem.poet?.name_ar || UTIL_STRINGS.UNKNOWN);

    const sections = {
        [OPTIONS.GENERAL_IDEA.VALUE]: {
            title: OPTIONS.GENERAL_IDEA.LABEL,
            content: explanation.general_idea,
            page: 1,
        },
        [OPTIONS.THEMES.VALUE]: {
            title: OPTIONS.THEMES.LABEL,
            content: explanation.themes,
            page: 2,
        },
        [OPTIONS.STYLES.VALUE]: {
            title: OPTIONS.STYLES.LABEL,
            content: explanation.styles,
            page: 3,
        },
        [OPTIONS.SUMMARY.VALUE]: {
            title: OPTIONS.SUMMARY.LABEL,
            content: explanation.summary,
            page: 4,
        },
    };

    const current = sections[section] || sections[OPTIONS.GENERAL_IDEA.VALUE];
    const body = escapeHtml((current.content || UTIL_STRINGS.UNKNOWN).slice(0, 3500));

    return [
        `<b>شرح ${EMBED_FIELDS.POEM}: ${escapeHtml(poem.name)} (#${poem.id})</b>`,
        `<b>${EMBED_FIELDS.POET}:</b> ${poetName} (#${poem.poet?.id})`,
        '',
        `<b>${current.title}</b>`,
        body,
        '',
        `<i>${UTIL_STRINGS.EXTRACTED_KATHER} • صفحة ${current.page} من 4</i>`,
    ].join('\n');
};