import { ERROR_MESSAGES, ERROR_TITLE } from '../../constants/errors.js';
import { escapeHtml } from '../html.js';
    
export const handleBotError = async (ctx, error) => {
    console.error(`[${error.name || 'Error'}]:`, error.message);

    const userMessage = error.userFriendlyMessage || ERROR_MESSAGES.STANDARD.USER;
    const formattedUserError = `<b>${ERROR_TITLE}</b>\n\n${escapeHtml(userMessage)}`;

    if (process.env.OWNER_ID && process.env.MODE !== 'DEV') {
        try {
            const stackTrace = error.stack
                ? error.stack.split('\n').slice(0, 4).join(' -> ')
                : error.message;
            const cleanDetails = escapeHtml(String(stackTrace).replace(/\n/g, ' ').slice(0, 1500));
            const commandName = escapeHtml(ctx.message?.text || ctx.callbackQuery?.data || 'Unknown');
            const userId = ctx.from?.id || 'Unknown';

            const alertText =
                `🚨 <b>Alert</b> | User: <code>${userId}</code> | Trigger: <code>${commandName}</code>\n` +
                `<b>Error:</b> ${escapeHtml(error.message)}\n` +
                `<b>Stack:</b> <code>${cleanDetails}</code>`;

            await ctx.api.sendMessage(process.env.OWNER_ID, alertText, { parse_mode: 'HTML' });
        } catch (dmError) {
            console.error('Failed to send error alert to owner:', dmError.message);
        }
    }

    try {
        if (ctx.callbackQuery) {
            await ctx.answerCallbackQuery({ text: userMessage.slice(0, 200), show_alert: true }).catch(() => {});
        }
        await ctx.reply(formattedUserError, { parse_mode: 'HTML' });
    } catch (fallbackError) {
        console.error('Failed to send error message to Telegram:', fallbackError.message);
    }
};