import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { POEM_COMPONENTS_IDS } from '../../constants/components.js';



export const buildPoemComponents = (poem) => {
    const row = new ActionRowBuilder();


    row.addComponents(
        new ButtonBuilder()
            .setCustomId(POEM_COMPONENTS_IDS.POEM_LINES.ID)
            .setLabel(`${POEM_COMPONENTS_IDS.POEM_LINES.LABEL} (${poem.verse_count})`)
            .setStyle(ButtonStyle.Primary)
            .setDisabled(poem.verse_count === 0),
        new ButtonBuilder()
            .setCustomId(POEM_COMPONENTS_IDS.POEM_POET.ID)
            .setLabel(POEM_COMPONENTS_IDS.POEM_POET.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(!poem.poet),
        new ButtonBuilder()
            .setCustomId(POEM_COMPONENTS_IDS.POEM_AUDIO.ID)
            .setLabel(POEM_COMPONENTS_IDS.POEM_AUDIO.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(!poem.has_audio),
        new ButtonBuilder()
            .setCustomId(POEM_COMPONENTS_IDS.POEM_EXPLANATION.ID)
            .setLabel(POEM_COMPONENTS_IDS.POEM_EXPLANATION.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(!poem.has_explanation),
        new ButtonBuilder()
            .setCustomId(POEM_COMPONENTS_IDS.POEM_RANDOM.ID)
            .setLabel(POEM_COMPONENTS_IDS.POEM_RANDOM.LABEL)
            .setStyle(ButtonStyle.Success)
    );

    return [row];
};