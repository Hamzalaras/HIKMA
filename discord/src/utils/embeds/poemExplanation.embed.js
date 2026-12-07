import { EmbedBuilder } from 'discord.js';
import { EMBED_COLORS, EMBED_FIELDS, UTIL_STRINGS } from '../../constants/embeds.js';
import { POEM_EXPLANATION_SELECTOR_IDS } from '../../constants/components.js';

const { OPTIONS } = POEM_EXPLANATION_SELECTOR_IDS;

export const buildPoemExplanationEmbed = (poem, explanation, section = OPTIONS.GENERAL_IDEA.VALUE) => {
    const poetName = poem.poet.name_ar || UTIL_STRINGS.UNKNOWN;

    const sections = {
        [OPTIONS.GENERAL_IDEA.VALUE]: {
            title: OPTIONS.GENERAL_IDEA.LABEL,
            content: explanation.general_idea,
            page: 1,
        },
        [OPTIONS.THEMES.VALUE]: {
            title: OPTIONS.THEMES.LABEL,
            content: explanation.themes,
            page: 2,
        },
        [OPTIONS.STYLES.VALUE]: {
            title: OPTIONS.STYLES.LABEL,
            content: explanation.styles,
            page: 3,
        },
        [OPTIONS.SUMMARY.VALUE]: {
            title: OPTIONS.SUMMARY.LABEL,
            content: explanation.summary,
            page: 4,
        },
    };

    const currentSection = sections[section];
    const description = `### ${currentSection.title}\n\n${currentSection.content}`.slice(0, 4096);

    const embed = new EmbedBuilder()
        .setColor(EMBED_COLORS.CAMEL)
        .setAuthor({ name: `${EMBED_FIELDS.POET}: ${poetName} (${poem.poet.id}#)` })
        .setTitle(`شرح ${EMBED_FIELDS.POEM}: ${poem.name} (${poem.id}#)`)
        .setDescription(description)
        .setFooter({ text: `${UTIL_STRINGS.EXTRACTED_KATHER} • صفحة ${currentSection.page} من 4` })
        .setTimestamp();

    return embed;
};