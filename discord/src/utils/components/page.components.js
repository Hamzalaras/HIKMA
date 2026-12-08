import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { PAGE_COMPONENTS_IDS } from '../../constants/components.js';

export const buildPageComponents = (currentEmbedPage, totalPages) => {
    const row = new ActionRowBuilder().addComponents(
                    new ButtonBuilder()
                        .setCustomId(PAGE_COMPONENTS_IDS.PAGE_PREV.ID)
                        .setLabel(PAGE_COMPONENTS_IDS.PAGE_PREV.LABEL)
                        .setStyle(ButtonStyle.Primary)
                        .setDisabled(currentEmbedPage <= 1),
                    new ButtonBuilder()
                        .setCustomId(PAGE_COMPONENTS_IDS.PAGE_NEXT.ID)
                        .setLabel(PAGE_COMPONENTS_IDS.PAGE_NEXT.LABEL)
                        .setStyle(ButtonStyle.Primary)
                        .setDisabled(currentEmbedPage >= totalPages)
                );
    return [row];
};