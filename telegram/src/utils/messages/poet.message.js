import { EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';
import { escapeHtml, formatGender } from '../html.js';

export const buildPoetMessage = (poet) => {
    let biography = poet.bio || UTIL_STRINGS.NO_BIO;
    if (biography.length > 1024) {
        biography = `${escapeHtml(biography.substring(0, 1024))}...\n<b>${UTIL_STRINGS.READ_MORE}</b>`;
    } else {
        biography = escapeHtml(biography);
    }

    const gender = formatGender(poet.gender);
    const country = escapeHtml(poet.country?.name_ar || UTIL_STRINGS.UNKNOWN);
    const era = escapeHtml(poet.era?.name_ar || UTIL_STRINGS.UNKNOWN);

    return [
        `<b>${EMBED_FIELDS.POET}: ${escapeHtml(poet.name_ar)} (#${poet.id})</b>`,
        '',
        biography,
        '',
        `• <b>${EMBED_FIELDS.GENDER}:</b> ${gender}`,
        `• <b>${EMBED_FIELDS.COUNTRY}:</b> ${country}`,
        `• <b>${EMBED_FIELDS.ERA}:</b> ${era}`,
        '',
        `<i>${UTIL_STRINGS.EXTRACTED_KATHER}</i>`,
    ].join('\n');
};