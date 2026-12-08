import { EmbedBuilder } from 'discord.js';
import { EMBED_COLORS, UTIL_STRINGS } from '../../constants/embeds.js';

export const buildLinesEmbed = (lines, page, totalPages) => {

    const poets = new Map();
    for (let i = 0; i < lines.length; i++) {
        const poetId = lines[i].poet.id;
        const poemId = lines[i].poem.id;

        if (!poets.has(poetId)) {
            poets.set(poetId, { name: lines[i].poet.name_ar, id: lines[i].poet.id, poems: new Map() });
        }

        const { poems: poetsPoems } = poets.get(poetId);

        if (!poetsPoems.has(poemId)) {
            poetsPoems.set(poemId, { name: lines[i].poem.name, id: lines[i].poem.id, lines: []});
        }

        poetsPoems.get(poemId).lines.push(lines[i].verse);
    }

    let description = '';
    for (const [, poetData] of poets) {
        description += `🎭 **${poetData.name}** (${poetData.id}#)\n`;
        for (const [, poemData] of poetData.poems) {
            description += `📖 *${poemData.name}* (${poemData.id}#)\n`;

            for (let i = 0; i < poemData.lines.length; i++) {
                description += `> ${poemData.lines[i]}\n`;
            }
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