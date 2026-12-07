import { EmbedBuilder } from 'discord.js';
import { EMBED_COLORS, EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';

export const buildPoetEmbed = (poet) => {

    let biography = poet.bio || UTIL_STRINGS.NO_BIO;
    if (biography.length > 1024) {
        biography = `${biography.substring(0, 800)}...\n**${UTIL_STRINGS.READ_MORE}**`;
    }

    const gender = poet.gender ?
                        poet.gender === 'male' ? 'ذكر' : 'أنثى'
                        : UTIL_STRINGS.UNKNOWN;
    const country = poet.country?.name_ar || UTIL_STRINGS.UNKNOWN;
    const era = poet.era?.name_ar || UTIL_STRINGS.UNKNOWN;

    const embed = new EmbedBuilder()
        .setColor(EMBED_COLORS.CAMEL)
        .setTitle(`${EMBED_FIELDS.POET}: ${poet.name_ar} (${poet.id}#)`)
        .setDescription(biography)
        .addFields(
            { name: EMBED_FIELDS.GENDER, value: gender, inline: true },
            { name: EMBED_FIELDS.COUNTRY, value: country, inline: true },
            { name: EMBED_FIELDS.ERA, value: era, inline: true }
        )
        .setFooter({ text: UTIL_STRINGS.EXTRACTED_KATHER })
        .setTimestamp();

    return embed;
};