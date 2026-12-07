import { MessageFlags } from 'discord.js';

export const checkUser = async (interaction, collectorInteraction) => {
    if (collectorInteraction.user.id === interaction.user.id) {
        return true;
    }
    
    await collectorInteraction.reply({
        content: 'لا يمكنك استخدام هذه الأزرار.',
        flags: MessageFlags.Ephemeral,
    }).catch(() => {});
    
    return false;
};