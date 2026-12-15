import { LINE_COMMAND } from '../../constants/commands/poetry.commands.js';
import { getSingleLine } from '../../services/line.services.js';
import { buildSingleLineMessage } from '../../utils/messages/line.message.js';
import { buildSingleLineKeyboard } from '../../utils/keyboards/line.keyboard.js';
import { parseCommandArgs } from '../../utils/parseArgs.js';
import { runWithLoading, safeEditMessage } from '../../utils/ui.helpers.js';

export const executeLine = async (ctx, params = null) => {
    const filters = params ?? parseCommandArgs(ctx, 'lineId');
    const { poetId, gender, era, country, poemId, topic, poemType, sea, quafia, lineId } = filters;

    await runWithLoading(ctx, async (target) => {
        const line = await getSingleLine(poetId, gender, era, country, poemId, topic, poemType, sea, quafia, lineId);

        const text = buildSingleLineMessage(line);
        const reply_markup = buildSingleLineKeyboard(line);

        await safeEditMessage(ctx, text, { parse_mode: 'HTML', reply_markup }, target);
    }, '⏳ <i>جاري البحث عن البيت...</i>');
};

export default {
    name: LINE_COMMAND.TG_NAME,
    arabicName: LINE_COMMAND.NAME,
    description: LINE_COMMAND.DESCRIPTION,
    execute: executeLine,
};