import { EmbedBuilder } from 'discord.js';
import { EMBED_COLORS, EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';



export const buildSearchCommandEmbed = (data, query, searchIn, page, totalPages) => {

    let description = '';
    for (let i = 0; i < data.length; i++) {
        const content = data[i].name_ar || data[i].name || data[i].verse;
        description += `*🔹 ${content}* (${data[i].id}#)\n`
    }

    const searchInValue = searchIn === 'poets' ?
                            EMBED_FIELDS.POETS
                            : searchIn === 'poems' ?
                                EMBED_FIELDS.POEMS
                                : EMBED_FIELDS.LINES;
    const embed = new EmbedBuilder()
        .setColor(EMBED_COLORS.CAMEL)
        .setTimestamp()
        .setDescription(description)
        .setTitle(`🔍 نتائج البحث عن: **${query}**\n${searchInValue}`)
        .setFooter({ text: `${UTIL_STRINGS.EXTRACTED_KATHER} • صفحة ${page} من ${totalPages}` });

    return embed;
};