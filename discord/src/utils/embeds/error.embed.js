import { EmbedBuilder } from 'discord.js';
import { KatherBotError } from '../errors/Errors.js';
import { ERROR_MESSAGES, ERROR_TITLE } from '../../constants/errors.js';
import { EMBED_COLORS } from '../../constants/embeds.js';

export const buildErrorEmbed = (error) => {
    const description = error instanceof KatherBotError ?
                            error.userFriendlyMessage 
                            : ERROR_MESSAGES.STANDARD.USER;

    const embed = new EmbedBuilder()
                    .setColor(EMBED_COLORS.RED)
                    .setTitle(ERROR_TITLE)
                    .setDescription(description)
                    .setTimestamp();
    return embed;
};