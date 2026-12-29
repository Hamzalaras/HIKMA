import { EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';
import { escapeHtml } from '../html.js';

export const buildSearchMessage = (data, query, searchIn, page, totalPages) => {
    const searchInValue = searchIn === 'poets'
        ? EMBED_FIELDS.POETS
        : searchIn === 'poems'
            ? EMBED_FIELDS.POEMS
            : EMBED_FIELDS.LINES;

    const lines = [
        `🔍 <b>نتائج البحث عن: ${escapeHtml(query)}</b>`,
        searchInValue,
        '',
    ];

    if (!data || data.length === 0) {
        lines.push('<i>لا توجد نتائج مطابقة لبحثك.</i>');
    } else {
        for (const item of data) {
            const content = item.name_ar || item.name || item.verse || '';
            lines.push(`🔹 <i>${escapeHtml(content)}</i> (#${item.id})`);
        }
    }

    lines.push('');
    lines.push(`<i>${UTIL_STRINGS.EXTRACTED_KATHER} • صفحة ${page} من ${totalPages}</i>`);
    return lines.join('\n');
};