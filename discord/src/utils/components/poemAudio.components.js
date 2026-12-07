import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { POEM_AUDIO_COMPONENTS_IDS } from '../../constants/components.js';

export const buildPoemAudioComponents = (poem) => {
    const row = new ActionRowBuilder();

    row.addComponents(
        new ButtonBuilder()
            .setCustomId(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_LINES.ID)
            .setLabel(`${POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_LINES.LABEL} (${poem.verse_count})`)
            .setStyle(ButtonStyle.Primary)
            .setDisabled(poem.verse_count === 0),
        new ButtonBuilder()
            .setCustomId(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_POET.ID)
            .setLabel(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_POET.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(!poem.poet),
        new ButtonBuilder()
            .setCustomId(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_POEM.ID)
            .setLabel(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_POEM.LABEL)
            .setStyle(ButtonStyle.Secondary),
        new ButtonBuilder()
            .setCustomId(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_EXPLANATION.ID)
            .setLabel(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_EXPLANATION.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(!poem.has_explanation),
        new ButtonBuilder()
            .setCustomId(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_RANDOM.ID)
            .setLabel(POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_RANDOM.LABEL)
            .setStyle(ButtonStyle.Success)
    );

    return [row];
};