import { Events } from 'discord.js';
import { handleInteractionError } from '../utils/errors/errorHandler.js';

export default {
    name: Events.InteractionCreate,
    async execute(interaction) {
        const command = interaction.client.commands.get(interaction.commandName);
        if (!command) return;

        if (interaction.isAutocomplete()) {
            try {
                if (command.autocompleteHandler) {
                    return await command.autocompleteHandler(interaction);
                }
            } catch (error) {
                console.error('[Autocomplete Error]:', error);
                return await interaction.respond([]).catch(() => {});
            }
            return;
        }

        if (interaction.isChatInputCommand()) {
            try {
                await command.execute(interaction);
            } catch (error) {
                console.error('[Command Execution Error]:', error);
                await handleInteractionError(interaction, error);
            }
        }
    }
};