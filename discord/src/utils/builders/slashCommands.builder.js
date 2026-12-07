import { SlashCommandBuilder } from 'discord.js';


export const buildSlashCommand = (COMMAND) => {
    const data = new SlashCommandBuilder()
                     .setName(COMMAND.NAME)
                     .setDescription(COMMAND.DESCRIPTION)
    if (!COMMAND.OPTIONS) {
        return data;
    }

    for (const option of Object.values(COMMAND.OPTIONS)) {
        data.addStringOption(opt => {
                opt.setName(option.NAME)
                opt.setDescription(option.DESCRIPTION)
                
                if (option.CHOICES) opt.addChoices(...option.CHOICES);
                if (option.AUTOCOMPLETE) opt.setAutocomplete(true);
                if (option.REQUIRED) opt.setRequired(true);

                return opt;
            }
        );
    }

    return data;
};