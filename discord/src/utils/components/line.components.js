import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { LINE_COMPONENTS_IDS } from '../../constants/components.js';

export const buildSingleLineComponents = (line) => {
    const row = new ActionRowBuilder();

    row.addComponents(
        new ButtonBuilder()
            .setCustomId(LINE_COMPONENTS_IDS.LINE_POEM.ID)
            .setLabel(LINE_COMPONENTS_IDS.LINE_POEM.LABEL)
            .setStyle(ButtonStyle.Primary)
            .setDisabled(!line.poem),
        new ButtonBuilder()
            .setCustomId(LINE_COMPONENTS_IDS.LINE_POET.ID)
            .setLabel(LINE_COMPONENTS_IDS.LINE_POET.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(!line.poet),
        new ButtonBuilder()
            .setCustomId(LINE_COMPONENTS_IDS.LINE_RANDOM.ID)
            .setLabel(LINE_COMPONENTS_IDS.LINE_RANDOM.LABEL)
            .setStyle(ButtonStyle.Success)
    );

    return [row];
};