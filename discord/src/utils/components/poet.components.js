import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { POET_COMPONENTS_IDS } from '../../constants/components.js';

export const buildPoetComponents = (poet) => {
    const row = new ActionRowBuilder();

    row.addComponents(
        new ButtonBuilder()
            .setCustomId(POET_COMPONENTS_IDS.POET_POEMS.ID)
            .setLabel(`${POET_COMPONENTS_IDS.POET_POEMS.LABEL} (${poet.poem_count})`)
            .setStyle(ButtonStyle.Primary)
            .setDisabled(poet.poem_count == 0),
        new ButtonBuilder()
            .setCustomId(POET_COMPONENTS_IDS.POET_LINES.ID)
            .setLabel(POET_COMPONENTS_IDS.POET_LINES.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(poet.poem_count == 0),
        new ButtonBuilder()
            .setCustomId(POET_COMPONENTS_IDS.POET_RANDOM.ID)
            .setLabel(POET_COMPONENTS_IDS.POET_RANDOM.LABEL)
            .setStyle(ButtonStyle.Success)
    );

    return [row];
};