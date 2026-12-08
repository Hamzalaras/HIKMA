import { EmbedBuilder } from 'discord.js';
import { EMBED_COLORS, EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';

export const buildSingleLineEmbed = (line) => {
    const poem = line.poem || {};
    const poet = line.poet || {};

    const content = line.verse || UTIL_STRINGS.UNKNOWN;
    const poetName = poet.name_ar || UTIL_STRINGS.UNKNOWN;
    const poetId = poet.id || UTIL_STRINGS.UNKNOWN;
    const poemName = poem.name || UTIL_STRINGS.UNKNOWN;
    const poemId = poem.id || UTIL_STRINGS.UNKNOWN;

    const gender = poet.gender ?
                        poet.gender === 'male' ? 'ذكر' : 'أنثى'
                        : UTIL_STRINGS.UNKNOWN;
    const country = poet.country?.name_ar || UTIL_STRINGS.UNKNOWN;
    const era = poet.era?.name_ar || UTIL_STRINGS.UNKNOWN;
    const topic = poem.topic?.name_ar || UTIL_STRINGS.UNKNOWN;
    const sea = poem.sea?.name_ar || UTIL_STRINGS.UNKNOWN;
    const quafia = poem.quafia?.name_ar || UTIL_STRINGS.UNKNOWN;
    const poemType = poem.type?.name_ar || UTIL_STRINGS.UNKNOWN;

    const embed = new EmbedBuilder()
        .setColor(EMBED_COLORS.CAMEL)
        .setTitle(EMBED_FIELDS.LINE)
        .setAuthor({ name: `${EMBED_FIELDS.POET}: ${poetName} (${poetId}#)\n ${EMBED_FIELDS.POEM}: ${poemName} (${poemId}#)` })
        .setDescription(`**${content}**\n(#${line.id})`)
        .addFields(
            { name: EMBED_FIELDS.GENDER, value: gender, inline: true },
            { name: EMBED_FIELDS.COUNTRY, value: country, inline: true },
            { name: EMBED_FIELDS.ERA, value: era, inline: true },
            { name: EMBED_FIELDS.SEA, value: sea, inline: true },
            { name: EMBED_FIELDS.TOPIC, value: topic, inline: true },
            { name: EMBED_FIELDS.QUAFIA, value: quafia, inline: true },
            { name: EMBED_FIELDS.POEM_TYPE, value: poemType, inline: true }
        )
        .setFooter({ text: UTIL_STRINGS.EXTRACTED_KATHER })
        .setTimestamp();

    return embed;
};