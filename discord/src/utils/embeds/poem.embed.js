import { EmbedBuilder } from 'discord.js';
import { EMBED_COLORS, EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';

export const buildPoemEmbed = (poem, lines) => {
    let description = lines.map(line => line.content).join('\n'); 
    if (!description.length) description = UTIL_STRINGS.UNKNOWN;

    if (description.length > 1024) {
        description = description.substring(0, 1020) + '...';
    }

    const poetName = poem.poet.name_ar || UTIL_STRINGS.UNKNOWN;
    const poetId = poem.poet.id || UTIL_STRINGS.UNKNOWN;
    const gender = poem.poet.gender ?
                        poem.poet.gender === 'male' ? 'ذكر' : 'أنثى'
                        : UTIL_STRINGS.UNKNOWN;
    const country = poem.poet?.country?.name_ar || UTIL_STRINGS.UNKNOWN;
    const era = poem.poet?.era?.name_ar || UTIL_STRINGS.UNKNOWN;
    const topic = poem.topic?.name_ar || UTIL_STRINGS.UNKNOWN;
    const sea = poem.sea?.name_ar || UTIL_STRINGS.UNKNOWN;
    const quafia = poem.quafia?.name_ar || UTIL_STRINGS.UNKNOWN;
    const poemType = poem.type?.name_ar || UTIL_STRINGS.UNKNOWN;

    const embed = new EmbedBuilder()
        .setColor(EMBED_COLORS.CAMEL)
        .setTitle(`${EMBED_FIELDS.POEM}: ${poem.name} (${poem.id}#)`)
        .setAuthor({ name: `${EMBED_FIELDS.POET}: ${poetName} (${poetId}#)` })
        .setDescription(description)
        .addFields(
            { name: EMBED_FIELDS.POET, value: poetName, inline: true },
            { name: EMBED_FIELDS.GENDER, value: gender, inline: true },
            { name: EMBED_FIELDS.COUNTRY, value: country, inline: true },
            { name: EMBED_FIELDS.ERA, value: era, inline: true },
            { name: EMBED_FIELDS.SEA, value: sea, inline: true },
            { name: EMBED_FIELDS.TOPIC, value: topic, inline: true },
            { name: EMBED_FIELDS.QUAFIA, value: quafia, inline: true },
            { name: EMBED_FIELDS.POEM_TYPE, value: poemType, inline: true },
        )
        .setFooter({ text: UTIL_STRINGS.EXTRACTED_KATHER })
        .setTimestamp();

    return embed;
};