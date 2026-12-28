import { ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } from 'discord.js';
import { SEARCH_COMPONENTS_IDS } from '../../constants/components.js';

export const buildSearchSelector = (data) => {
    const row = new ActionRowBuilder().addComponents(
                    new StringSelectMenuBuilder()
                    .setCustomId(SEARCH_COMPONENTS_IDS.ID)
                    .setPlaceholder(SEARCH_COMPONENTS_IDS.PLACEHOLDER)
                    .addOptions(
                        data.map(result => {
                                return new StringSelectMenuOptionBuilder()
                                        .setLabel((result.name_ar || result.name || result.verse).slice(0, 100))
                                        .setDescription(`#${result.id}`)
                                        .setValue(String(result.id))
                                        .setEmoji('🔹')
                            }
                        )
                    )
            );
    return row;
};