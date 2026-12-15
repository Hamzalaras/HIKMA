import { EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';
import { escapeHtml, formatDuration, formatGender } from '../html.js';

export const buildPoemAudioCaption = (poem, durationSec) => {
    const poetName = escapeHtml(poem.poet?.name_ar || UTIL_STRINGS.UNKNOWN);
    const gender = formatGender(poem.poet?.gender);
    const country = escapeHtml(poem.poet?.country?.name_ar || UTIL_STRINGS.UNKNOWN);
    const era = escapeHtml(poem.poet?.era?.name_ar || UTIL_STRINGS.UNKNOWN);
    const topic = escapeHtml(poem.topic?.name_ar || UTIL_STRINGS.UNKNOWN);
    const sea = escapeHtml(poem.sea?.name_ar || UTIL_STRINGS.UNKNOWN);
    const quafia = escapeHtml(poem.quafia?.name_ar || UTIL_STRINGS.UNKNOWN);
    const poemType = escapeHtml(poem.type?.name_ar || UTIL_STRINGS.UNKNOWN);
    const duration = formatDuration(durationSec);

    return [
        `<b>${EMBED_FIELDS.POEM}: ${escapeHtml(poem.name)} (#${poem.id})</b>`,
        `<b>${EMBED_FIELDS.POET}:</b> ${poetName} (#${poem.poet?.id})`,
        '',
        `• <b>${EMBED_FIELDS.GENDER}:</b> ${gender} | <b>${EMBED_FIELDS.COUNTRY}:</b> ${country}`,
        `• <b>${EMBED_FIELDS.ERA}:</b> ${era} | <b>${EMBED_FIELDS.SEA}:</b> ${sea}`,
        `• <b>${EMBED_FIELDS.TOPIC}:</b> ${topic} | <b>${EMBED_FIELDS.QUAFIA}:</b> ${quafia}`,
        `• <b>${EMBED_FIELDS.POEM_TYPE}:</b> ${poemType} | <b>${EMBED_FIELDS.DURATION}:</b> ${duration}`,
    ].join('\n').slice(0, 1024);
};