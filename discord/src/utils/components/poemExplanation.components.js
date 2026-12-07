import { ActionRowBuilder, ButtonBuilder, ButtonStyle, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } from 'discord.js';
import { POEM_EXPLANATION_COMPONENTS_IDS, POEM_EXPLANATION_SELECTOR_IDS } from '../../constants/components.js';

export const buildPoemExplanationSelector = (selectedSection) => {
    const options = Object.values(POEM_EXPLANATION_SELECTOR_IDS.OPTIONS);

    const row = new ActionRowBuilder().addComponents(
        new StringSelectMenuBuilder()
            .setCustomId(POEM_EXPLANATION_SELECTOR_IDS.ID)
            .setPlaceholder(POEM_EXPLANATION_SELECTOR_IDS.PLACEHOLDER)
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

    return row;
};

export const buildPoemExplanationButtons = (poem) => {
    const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_LINES.ID)
            .setLabel(`${POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_LINES.LABEL} (${poem.verse_count})`)
            .setStyle(ButtonStyle.Primary)
            .setDisabled(poem.verse_count === 0),
        new ButtonBuilder()
            .setCustomId(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_POET.ID)
            .setLabel(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_POET.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(!poem.poet),
        new ButtonBuilder()
            .setCustomId(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_POEM.ID)
            .setLabel(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_POEM.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(!poem.id),
        new ButtonBuilder()
            .setCustomId(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_AUDIO.ID)
            .setLabel(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_AUDIO.LABEL)
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(!poem.has_audio),
        new ButtonBuilder()
            .setCustomId(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_RANDOM.ID)
            .setLabel(POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_RANDOM.LABEL)
            .setStyle(ButtonStyle.Success)
    );

    return row;
};

export const buildPoemExplanationComponents = (poem, selectedSection = POEM_EXPLANATION_SELECTOR_IDS.OPTIONS.GENERAL_IDEA.VALUE) => {
    return [
        buildPoemExplanationSelector(selectedSection),
        buildPoemExplanationButtons(poem),
    ];
};