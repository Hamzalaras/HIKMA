import { POET_COMMAND } from '../../constants/commands/poetry.commands.js';
import { getPoet } from '../../services/poet.service.js';
import { buildPoetMessage } from '../../utils/messages/poet.message.js';
import { buildPoetKeyboard } from '../../utils/keyboards/poet.keyboard.js';
import { parseCommandArgs } from '../../utils/parseArgs.js';
import { runWithLoading, safeEditMessage } from '../../utils/ui.helpers.js';

export const executePoet = async (ctx, params = null) => {
    const filters = params ?? parseCommandArgs(ctx, 'poetId');
    const { poetId, gender, era, country } = filters;

    await runWithLoading(ctx, async (target) => {
        const poet = await getPoet(poetId, gender, era, country);
        const text = buildPoetMessage(poet);
        const reply_markup = buildPoetKeyboard(poet);

        await safeEditMessage(ctx, text, { parse_mode: 'HTML', reply_markup }, target);
    }, '⏳ <i>جاري البحث عن الشاعر...</i>');
};

export default {
    name: POET_COMMAND.TG_NAME,
    arabicName: POET_COMMAND.NAME,
    description: POET_COMMAND.DESCRIPTION,
    execute: executePoet,
};