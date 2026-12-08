import { AttachmentBuilder } from 'discord.js';

export const buildPoemAudioAttachment = (poem, audioUrl) => {

    const attachment = new AttachmentBuilder(audioUrl, {
        name: `${(poem.name)}.mp3`,
        description: `إلقاء قصيدة: ${poem.name} (${poem.id}#)`,
    });

    return [attachment];
};