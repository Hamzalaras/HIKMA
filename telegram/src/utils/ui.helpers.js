

export const safeEditMessage = async (ctx, text, extra = {}, target = null) => {
    try {
        if (target) {
            return await ctx.api.editMessageText(target.chatId, target.messageId, text, extra);
        }
        return await ctx.editMessageText(text, extra);
    } catch (err) {
        if (err.description?.includes('message is not modified')) return;
        throw err;
    }
};

export const runWithLoading = async (ctx, task, loadingText = '⏳ <i>جاري التفكير وجلب البيانات...</i>') => {
    const loadingMsg = await ctx.reply(loadingText, { parse_mode: 'HTML' });
    const target = { chatId: ctx.chat.id, messageId: loadingMsg.message_id };

    try {
        return await task(target);
    } catch (err) {
        await ctx.api.deleteMessage(target.chatId, target.messageId).catch(() => {});
        throw err;
    }
};