import { EmbedBuilder } from 'discord.js';
import { EMBED_COLORS, UTIL_STRINGS } from '../../constants/embeds.js';
import { HELP_SELECTOR_IDS } from '../../constants/components.js';
import { HELP_SECTIONS } from '../../constants/commands/utils.commands.js';

export const buildHelpEmbed = (section = HELP_SELECTOR_IDS.OPTIONS.OVERVIEW.VALUE) => {
    const currentSection = HELP_SECTIONS[section];

    const embed = new EmbedBuilder()
        .setColor(EMBED_COLORS.CAMEL)
        .setTitle(currentSection.title)
        .setDescription(currentSection.description)
        .setFooter({ text: UTIL_STRINGS.EXTRACTED_KATHER })
        .setTimestamp();

    return embed;
};