import { ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } from 'discord.js';
import { POEMS_COMPONENTS_IDS } from '../../constants/components.js';

export const buildPoemsSelector = (poems) => {
    const row = new ActionRowBuilder().addComponents(
                    new StringSelectMenuBuilder()
                    .setCustomId(POEMS_COMPONENTS_IDS.ID)
                    .setPlaceholder(POEMS_COMPONENTS_IDS.PLACEHOLDER)
                    .addOptions(
                        poems.map((poem) =>
                            new StringSelectMenuOptionBuilder()
                                .setLabel(poem.name.slice(0, 100))
                                .setDescription(poem.poet.name_ar.slice(0, 100))
                                .setValue(String(poem.id))
                                .setEmoji('📖')
                        )
                    )
                );
    return row;
};