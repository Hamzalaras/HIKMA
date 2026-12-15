import { HELP_COMMAND } from '../../constants/commands/utils.commands.js';
import { buildHelpMessage } from '../../utils/messages/help.message.js';
import { buildHelpKeyboard } from '../../utils/keyboards/help.keyboard.js';
import { safeEditMessage } from '../../utils/ui.helpers.js';

export const executeHelp = async (ctx) => {
    await ctx.reply(buildHelpMessage(), {
        parse_mode: 'HTML',
        reply_markup: buildHelpKeyboard(),
    });
};

export const handleHelpSectionCallback = async (ctx, section) => {
    await safeEditMessage(ctx, buildHelpMessage(section), {
        parse_mode: 'HTML',
        reply_markup: buildHelpKeyboard(section),
    });
    await ctx.answerCallbackQuery().catch(() => {});
};

export default {
    name: HELP_COMMAND.TG_NAME,
    arabicName: HELP_COMMAND.NAME,
    description: HELP_COMMAND.DESCRIPTION,
    execute: executeHelp,
};