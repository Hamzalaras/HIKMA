import { EmbedBuilder } from 'discord.js';
import { EMBED_COLORS, UTIL_STRINGS } from '../../constants/embeds.js';

export const buildPoemsEmbed = (poems, page, totalPages) => {

    const poets = new Map();
    for (let i = 0; i < poems.length; i++) {
        const poetId = poems[i].poet.id;

        if (!poets.has(poetId)) {
            poets.set(poetId, { name: poems[i].poet.name_ar, id: poems[i].poet.id, poems: [] });
        }

        const { poems: poetsPoems } = poets.get(poetId);

        poetsPoems.push(poems[i]);
    }
    let description = '';
    for (const [, poetData] of poets) {
        description += `🎭 **${poetData.name}** (${poetData.id}#)\n`;
        for (let i = 0; i < poetData.poems.length; i++) {
            description += `> \u200F📖 *${poetData.poems[i].name}* \n`;
        }
        description += '\n';
    }

    const embed = new EmbedBuilder()
        .setColor(EMBED_COLORS.CAMEL)
        .setTimestamp()
        .setDescription(description)
        .setFooter({ text: `${UTIL_STRINGS.EXTRACTED_KATHER} • صفحة ${page} من ${totalPages}` });

    return embed;
};