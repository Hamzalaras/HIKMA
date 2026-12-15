import { POEM_AUDIO_COMMAND } from '../../constants/commands/poetry.commands.js';
import { getPoemAudio } from '../../services/poemAudio.services.js';
import { buildPoemAudioCaption } from '../../utils/messages/poemAudio.message.js';
import { buildPoemAudioKeyboard } from '../../utils/keyboards/poemAudio.keyboard.js';
import { parseCommandArgs } from '../../utils/parseArgs.js';
import { runWithLoading } from '../../utils/ui.helpers.js';

export const executePoemAudio = async (ctx, params = null) => {
    const filters = params ?? parseCommandArgs(ctx, 'poemId');
    const { poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasExplanation } = filters;

    await runWithLoading(ctx, async (target) => {
        await ctx.replyWithChatAction('upload_audio');

        const { poemAudioData, poemData } = await getPoemAudio(
            poetId, gender, era, country, poemId, topic, poemType, sea, quafia, true, hasExplanation
        );

        const caption = buildPoemAudioCaption(poemData.poem, poemAudioData.duration);
        const reply_markup = buildPoemAudioKeyboard(poemData.poem);

        await ctx.replyWithAudio(poemAudioData.audio_url, {
            caption,
            title: poemData.poem.name,
            performer: poemData.poem.poet?.name_ar,
            parse_mode: 'HTML',
            reply_markup,
        });

        await ctx.api.deleteMessage(target.chatId, target.messageId).catch(() => {});
    }, '⏳ <i>جاري تحضير المقطع الصوتي...</i>');
};

export default {
    name: POEM_AUDIO_COMMAND.TG_NAME,
    arabicName: POEM_AUDIO_COMMAND.NAME,
    description: POEM_AUDIO_COMMAND.DESCRIPTION,
    execute: executePoemAudio,
};