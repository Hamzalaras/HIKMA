import { ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } from 'discord.js';
import { HELP_SELECTOR_IDS } from '../../constants/components.js';

export const buildHelpComponents = (selectedSection = HELP_SELECTOR_IDS.OPTIONS.OVERVIEW.VALUE) => {
    const options = Object.values(HELP_SELECTOR_IDS.OPTIONS);

    const row = new ActionRowBuilder().addComponents(
        new StringSelectMenuBuilder()
            .setCustomId(HELP_SELECTOR_IDS.ID)
            .setPlaceholder(HELP_SELECTOR_IDS.PLACEHOLDER)
            .addOptions(
                options.map((option) =>
                    new StringSelectMenuOptionBuilder()
                        .setLabel(option.LABEL)
                        .setDescription(option.DESCRIPTION)
                        .setValue(option.VALUE)
                        .setEmoji(option.EMOJI)
                        .setDefault(option.VALUE === selectedSection)
                )
            )
    );

    return [row];
};