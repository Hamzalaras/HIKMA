import { POEM_COMMAND } from '../../constants/commands/poetry.commands.js';
import { getPoem } from '../../services/poem.service.js';
import { buildPoemMessage } from '../../utils/messages/poem.message.js';
import { buildPoemKeyboard } from '../../utils/keyboards/poem.keyboard.js';
import { parseCommandArgs } from '../../utils/parseArgs.js';
import { runWithLoading, safeEditMessage } from '../../utils/ui.helpers.js';

export const executePoem = async (ctx, params = null) => {
    const filters = params ?? parseCommandArgs(ctx, 'poemId');
    const { poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation } = filters;

    await runWithLoading(ctx, async (target) => {
        const { poem, lines } = await getPoem(
            poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation
        );

        const text = buildPoemMessage(poem, lines);
        const reply_markup = buildPoemKeyboard(poem);

        await safeEditMessage(ctx, text, { parse_mode: 'HTML', reply_markup }, target);
    }, '⏳ <i>جاري البحث عن القصيدة...</i>');
};

export default {
    name: POEM_COMMAND.TG_NAME,
    arabicName: POEM_COMMAND.NAME,
    description: POEM_COMMAND.DESCRIPTION,
    execute: executePoem,
};