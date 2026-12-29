import { executePoet } from '../commands/poetry/poet.command.js';
import { executePoem } from '../commands/poetry/poem.command.js';
import { executePoems, handlePoemsPageCallback } from '../commands/poetry/poems.command.js';
import { executeLine } from '../commands/poetry/line.command.js';
import { executeLines, handleLinesPageCallback } from '../commands/poetry/lines.command.js';
import { executePoemAudio } from '../commands/poetry/poemAudio.command.js';
import { executePoemExplanation, handleExplanationSectionCallback } from '../commands/poetry/poemExplanation.command.js';
import { handleSearchPageCallback } from '../commands/poetry/search.command.js';
import { handleHelpSectionCallback } from '../commands/utils/help.command.js';

export function callbackHandler(bot) {
    bot.on('callback_query:data', async (ctx) => {
        const data = ctx.callbackQuery.data;
        const [scope, action, arg1, arg2] = data.split(':');

        if (data === 'noop') {
            return ctx.answerCallbackQuery().catch(() => {});
        }
        if (scope === 'pms' && action === 'pg') {
            return handlePoemsPageCallback(ctx, arg1, Number(arg2));
        }
        if (scope === 'lns' && action === 'pg') {
            return handleLinesPageCallback(ctx, arg1, Number(arg2));
        }
        if (scope === 'srch' && action === 'pg') {
            return handleSearchPageCallback(ctx, arg1, Number(arg2));
        }
        if (scope === 'exp' && action === 'sec') {
            return handleExplanationSectionCallback(ctx, arg1, arg2);
        }
        if (scope === 'hlp' && action === 'sec') {
            return handleHelpSectionCallback(ctx, arg1);
        }

        await ctx.answerCallbackQuery().catch(() => {});

        if (action === 'rand') {
            if (scope === 'poet') return executePoet(ctx, {});
            if (scope === 'poem') return executePoem(ctx, {});
            if (scope === 'line') return executeLine(ctx, {});
            if (scope === 'aud') return executePoemAudio(ctx, {});
            if (scope === 'exp') return executePoemExplanation(ctx, {});
        }

        if (action === 'poet') return executePoet(ctx, { poetId: arg1 });
        if (action === 'poem' || action === 'show') return executePoem(ctx, { poemId: arg1 });
        if (action === 'line') return executeLine(ctx, { lineId: arg1 });
        if (action === 'aud') return executePoemAudio(ctx, { poemId: arg1 });
        if (action === 'exp') return executePoemExplanation(ctx, { poemId: arg1 });

        if (action === 'poems') {
            return executePoems(ctx, { poetId: arg1 });
        }
        if (action === 'lines') {
            return scope === 'poet'
                ? executeLines(ctx, { poetId: arg1 })
                : executeLines(ctx, { poemId: arg1 });
        }
    });
}