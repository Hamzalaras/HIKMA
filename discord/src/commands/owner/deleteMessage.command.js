

const execute = async ({ message, args }) => {
    const channelId = args[1];

    const targetChannel = channelId ?
                            await message.client.channels.fetch(channelId)
                            : message.channel;

    const targetMessage = await targetChannel.messages.fetch(args[0]);
    await targetMessage.delete();
};

export default {
    name: 'delete', execute,
};