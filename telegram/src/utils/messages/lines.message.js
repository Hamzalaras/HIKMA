import { UTIL_STRINGS } from '../../constants/embeds.js';
import { escapeHtml } from '../html.js';

export const buildLinesMessage = (lines, page, totalPages) => {
    const poets = new Map();

    for (const item of lines) {
        const poetId = item.poet.id;
        const poemId = item.poem.id;

        if (!poets.has(poetId)) {
            poets.set(poetId, { name: item.poet.name_ar, id: poetId, poems: new Map() });
        }

        const { poems } = poets.get(poetId);
        if (!poems.has(poemId)) {
            poems.set(poemId, { name: item.poem.name, id: poemId, lines: [] });
        }

        poems.get(poemId).lines.push(item.verse);
    }

    const output = [];
    for (const [, poetData] of poets) {
        output.push(`🎭 <b>${escapeHtml(poetData.name)}</b> (#${poetData.id})`);
        for (const [, poemData] of poetData.poems) {
            output.push(`📖 <i>${escapeHtml(poemData.name)}</i> (#${poemData.id})`);
            for (const verse of poemData.lines) {
                output.push(`   • ${escapeHtml(verse)}`);
            }
        }
        output.push('');
    }

    output.push(`<i>${UTIL_STRINGS.EXTRACTED_KATHER} • صفحة ${page} من ${totalPages}</i>`);
    return output.join('\n');
};