import { POEM_EXPLANATION_COMMAND } from '../../constants/commands/poetry.commands.js';
import { getPoemExplanation } from '../../services/poemExplanation.services.js';
import { buildPoemExplanationMessage } from '../../utils/messages/poemExplanation.message.js';
import { buildPoemExplanationKeyboard } from '../../utils/keyboards/poemExplanation.keyboard.js';
import { parseCommandArgs } from '../../utils/parseArgs.js';
import { runWithLoading, safeEditMessage } from '../../utils/ui.helpers.js';

export const executePoemExplanation = async (ctx, params = null) => {
    const filters = params ?? parseCommandArgs(ctx, 'poemId');
    const { poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio } = filters;

    await runWithLoading(ctx, async (target) => {
        const { poemExplanationData, poemData } = await getPoemExplanation(
            poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, true
        );

        const text = buildPoemExplanationMessage(poemData.poem, poemExplanationData);
        const reply_markup = buildPoemExplanationKeyboard(poemData.poem);

        await safeEditMessage(ctx, text, { parse_mode: 'HTML', reply_markup }, target);
    }, '⏳ <i>جاري جلب شرح القصيدة...</i>');
};

export const handleExplanationSectionCallback = async (ctx, poemId, section) => {
    await ctx.answerCallbackQuery().catch(() => {});
    await safeEditMessage(ctx, '⏳ <i>جاري تحميل القسم...</i>', { parse_mode: 'HTML' });

    const { poemExplanationData, poemData } = await getPoemExplanation(
        null, null, null, null, poemId, null, null, null, null, null, true
    );

    await safeEditMessage(
        ctx,
        buildPoemExplanationMessage(poemData.poem, poemExplanationData, section),
        {
            parse_mode: 'HTML',
            reply_markup: buildPoemExplanationKeyboard(poemData.poem, section),
        }
    );
};

export default {
    name: POEM_EXPLANATION_COMMAND.TG_NAME,
    arabicName: POEM_EXPLANATION_COMMAND.NAME,
    description: POEM_EXPLANATION_COMMAND.DESCRIPTION,
    execute: executePoemExplanation,
};