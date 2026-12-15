import { UTIL_STRINGS } from '../../constants/embeds.js';
import { escapeHtml } from '../html.js';

export const buildPoemsMessage = (poems, page, totalPages) => {
    const poets = new Map();

    for (const poem of poems) {
        const poetId = poem.poet.id;
        if (!poets.has(poetId)) {
            poets.set(poetId, { name: poem.poet.name_ar, id: poetId, poems: [] });
        }
        poets.get(poetId).poems.push(poem);
    }

    const lines = [];
    for (const [, poetData] of poets) {
        lines.push(`🎭 <b>${escapeHtml(poetData.name)}</b> (#${poetData.id})`);
        for (const p of poetData.poems) {
            lines.push(`   📖 <i>${escapeHtml(p.name)}</i> (#${p.id})`);
        }
        lines.push('');
    }

    lines.push(`<i>${UTIL_STRINGS.EXTRACTED_KATHER} • صفحة ${page} من ${totalPages}</i>`);
    return lines.join('\n');
};