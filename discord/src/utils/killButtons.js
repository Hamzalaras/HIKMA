import { ActionRowBuilder } from 'discord.js';


export const killButtons = async (interaction) => {
    try {
        const currentMessage = await interaction.fetchReply();
        if (!currentMessage.components || currentMessage.components.length === 0) return;
        
        const disabledComponents = currentMessage.components.map(row => {
            const builder = ActionRowBuilder.from(row);
            builder.components.forEach(button => {
                button.setDisabled(true);
            });
            return builder;
        });
    
        await interaction.editReply({
            components: disabledComponents,
        });
    } catch {}
};