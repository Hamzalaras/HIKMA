import { UTIL_STRINGS } from '../../constants/embeds.js';
import { HELP_SELECTOR_IDS } from '../../constants/components.js';
import { HELP_SECTIONS } from '../../constants/commands/utils.commands.js';
import { escapeHtml } from '../html.js';
import { BASIC_OPTIONS, SEARCH_COMMAND } from '../../constants/commands/poetry.commands.js';

const mdToHtml = (text) =>
    escapeHtml(text)
        .replace(/^### (.+)$/gm, '<b>$1</b>')
        .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
        .replace(/\*(.+?)\*/g, '<i>$1</i>')
        .replace(/`(.+?)`/g, '<code>$1</code>');

export const buildHelpMessage = (section = HELP_SELECTOR_IDS.OPTIONS.OVERVIEW.VALUE) => {
    const current = HELP_SECTIONS[section] || HELP_SECTIONS[HELP_SELECTOR_IDS.OPTIONS.OVERVIEW.VALUE];

    return [
        `<b>${escapeHtml(current.title)}</b>`,
        '',
        mdToHtml(current.description),
        '',
        '<b>💡 طريقة تمرير الفلاتر في تيليجرام:</b>',
        '• بحث سريع: <code>/شاعر المتنبي</code> أو <code>/قصيدة قفا نبك</code>',
        `• بحث مفلتر: <code>/${escapeHtml(SEARCH_COMMAND.NAME)} الليل النطاق:قصائد ${escapeHtml(BASIC_OPTIONS.ERA.NAME)}:العباسي</code>`,        '',
        `<i>${UTIL_STRINGS.EXTRACTED_KATHER}</i>`,
    ].join('\n');
};