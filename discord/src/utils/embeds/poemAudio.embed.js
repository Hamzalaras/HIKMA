import { EmbedBuilder } from 'discord.js';
import { EMBED_COLORS, EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';

const formatDuration = (seconds) => {
    if (typeof seconds !== 'number' || Number.isNaN(seconds)) return UTIL_STRINGS.UNKNOWN;
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
};

export const buildPoemAudioEmbed = (poem, durationSec) => {

    const poetName = poem.poet.name_ar || UTIL_STRINGS.UNKNOWN;
    const gender = poem.poet.gender ?
                        poem.poet.gender === 'male' ? 'ذكر' : 'أنثى'
                        : UTIL_STRINGS.UNKNOWN;
    const country = poem.poet.country?.name_ar || UTIL_STRINGS.UNKNOWN;
    const era = poem.poet.era?.name_ar || UTIL_STRINGS.UNKNOWN;
    const topic = poem.topic?.name_ar || UTIL_STRINGS.UNKNOWN;
    const sea = poem.sea?.name_ar || UTIL_STRINGS.UNKNOWN;
    const quafia = poem.quafia?.name_ar || UTIL_STRINGS.UNKNOWN;
    const poemType = poem.type?.name_ar || UTIL_STRINGS.UNKNOWN;

    const duration = formatDuration(durationSec);

    const embed = new EmbedBuilder()
        .setColor(EMBED_COLORS.CAMEL)
        .setTitle(`${EMBED_FIELDS.POEM}: ${poem.name} (${poem.id}#)`)
        .setAuthor({ name: `${EMBED_FIELDS.POET}: ${poetName} (${poem.poet.id}#)` })
        .addFields(
            { name: EMBED_FIELDS.GENDER, value: gender, inline: true },
            { name: EMBED_FIELDS.COUNTRY, value: country, inline: true },
            { name: EMBED_FIELDS.ERA, value: era, inline: true },
            { name: EMBED_FIELDS.SEA, value: sea, inline: true },
            { name: EMBED_FIELDS.TOPIC, value: topic, inline: true },
            { name: EMBED_FIELDS.QUAFIA, value: quafia, inline: true },
            { name: EMBED_FIELDS.POEM_TYPE, value: poemType, inline: true },
            { name: EMBED_FIELDS.DURATION, value: duration, inline: true },
        )
        .setFooter({ text: UTIL_STRINGS.EXTRACTED_KATHER })
        .setTimestamp();

    return embed;
};