import { EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';
import { escapeHtml, formatGender } from '../html.js';

export const buildSingleLineMessage = (line) => {
    const poem = line.poem || {};
    const poet = line.poet || {};

    const content = escapeHtml(line.verse || UTIL_STRINGS.UNKNOWN);
    const poetName = escapeHtml(poet.name_ar || UTIL_STRINGS.UNKNOWN);
    const poetId = poet.id || UTIL_STRINGS.UNKNOWN;
    const poemName = escapeHtml(poem.name || UTIL_STRINGS.UNKNOWN);
    const poemId = poem.id || UTIL_STRINGS.UNKNOWN;

    const gender = formatGender(poet.gender);
    const country = escapeHtml(poet.country?.name_ar || UTIL_STRINGS.UNKNOWN);
    const era = escapeHtml(poet.era?.name_ar || UTIL_STRINGS.UNKNOWN);
    const topic = escapeHtml(poem.topic?.name_ar || UTIL_STRINGS.UNKNOWN);
    const sea = escapeHtml(poem.sea?.name_ar || UTIL_STRINGS.UNKNOWN);
    const quafia = escapeHtml(poem.quafia?.name_ar || UTIL_STRINGS.UNKNOWN);
    const poemType = escapeHtml(poem.type?.name_ar || UTIL_STRINGS.UNKNOWN);

    return [
        `<b>${EMBED_FIELDS.LINE} (#${line.id})</b>`,
        `<b>${EMBED_FIELDS.POET}:</b> ${poetName} (#${poetId})`,
        `<b>${EMBED_FIELDS.POEM}:</b> ${poemName} (#${poemId})`,
        '',
        `<blockquote><b>${content}</b></blockquote>`,
        '',
        `• <b>${EMBED_FIELDS.GENDER}:</b> ${gender} | <b>${EMBED_FIELDS.COUNTRY}:</b> ${country}`,
        `• <b>${EMBED_FIELDS.ERA}:</b> ${era} | <b>${EMBED_FIELDS.SEA}:</b> ${sea}`,
        `• <b>${EMBED_FIELDS.TOPIC}:</b> ${topic} | <b>${EMBED_FIELDS.QUAFIA}:</b> ${quafia}`,
        `• <b>${EMBED_FIELDS.POEM_TYPE}:</b> ${poemType}`,
        '',
        `<i>${UTIL_STRINGS.EXTRACTED_KATHER}</i>`,
    ].join('\n');
};