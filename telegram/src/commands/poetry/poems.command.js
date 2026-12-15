import { POEMS_COMMAND } from '../../constants/commands/poetry.commands.js';
import { getPoems } from '../../services/poems.services.js';
import { buildPoemsMessage } from '../../utils/messages/poems.message.js';
import { buildPoemsKeyboard } from '../../utils/keyboards/poems.keyboard.js';
import { parseCommandArgs } from '../../utils/parseArgs.js';
import { runWithLoading, safeEditMessage } from '../../utils/ui.helpers.js';
import { SESSION_LOADING_PAGE_TEXT, SESSION_TIMEOUT_TEXT, SESSION_TTL_MS } from '../../constants/ui.js';

export const poemsSessions = new Map();

const createSessionId = () => Math.random().toString(36).slice(2, 8);

setInterval(() => {
    const now = Date.now();
    for (const [id, session] of poemsSessions) {
        if (now - session.lastAccessedAt > SESSION_TTL_MS) {
            poemsSessions.delete(id);
        }
    }
}, 5 * 60 * 1000).unref();

export const executePoems = async (ctx, params = null) => {
    const filters = params ?? parseCommandArgs(ctx, 'topic');
    const { poetId, gender, era, country, topic, poemType, sea, quafia, hasAudio, hasExplanation } = filters;

    await runWithLoading(ctx, async (target) => {
        const poemsPerPage = 6;
        const apiLimit = 20;
        const apiPage = 1;

        const { data: poems, pagination } = await getPoems(
            apiPage, apiLimit, poetId, gender, era, country, topic, poemType, sea, quafia, hasAudio, hasExplanation
        );

        const totalEmbedPages = Math.max(1, Math.ceil((pagination?.total || poems.length) / poemsPerPage));
        const sessionId = createSessionId();
        const now = Date.now();

        poemsSessions.set(sessionId, {
            poems,
            apiPage,
            apiLimit,
            poemsPerPage,
            hasMoreApi: pagination?.has_more || false,
            totalEmbedPages,
            currentPage: 1,
            filters,
            createdAt: now,
            lastAccessedAt: now,
        });

        const slice = poems.slice(0, poemsPerPage);
        const text = buildPoemsMessage(slice, 1, totalEmbedPages);
        const reply_markup = buildPoemsKeyboard(slice, sessionId, 1, totalEmbedPages);

        await safeEditMessage(ctx, text, { parse_mode: 'HTML', reply_markup }, target);
    }, '⏳ <i>جاري جلب قائمة القصائد...</i>');
};

export const handlePoemsPageCallback = async (ctx, sessionId, targetPage) => {
    const session = poemsSessions.get(sessionId);
    if (!session || Date.now() - session.lastAccessedAt > SESSION_TTL_MS) {
        poemsSessions.delete(sessionId);
        return ctx.answerCallbackQuery({ text: SESSION_TIMEOUT_TEXT, show_alert: true });
    }

    session.lastAccessedAt = Date.now();

    const { poems, poemsPerPage, apiLimit, totalEmbedPages, filters } = session;
    const safePage = Math.min(Math.max(1, Number(targetPage) || 1), totalEmbedPages);

    if (safePage === session.currentPage) {
        return ctx.answerCallbackQuery().catch(() => {});
    }

    await ctx.answerCallbackQuery().catch(() => {});
    await safeEditMessage(ctx, SESSION_LOADING_PAGE_TEXT, { parse_mode: 'HTML' });

    while (safePage * poemsPerPage > poems.length && session.hasMoreApi) {
        session.apiPage += 1;
        const { data, pagination } = await getPoems(
            session.apiPage, apiLimit,
            filters.poetId, filters.gender, filters.era, filters.country,
            filters.topic, filters.poemType, filters.sea, filters.quafia,
            filters.hasAudio, filters.hasExplanation
        );
        if (!data || data.length === 0) {
            session.hasMoreApi = false;
            break;
        }
        poems.push(...data);
        session.hasMoreApi = pagination?.has_more || false;
    }

    session.currentPage = safePage;
    const start = (safePage - 1) * poemsPerPage;
    const nextSlice = poems.slice(start, start + poemsPerPage);

    await safeEditMessage(ctx, buildPoemsMessage(nextSlice, safePage, totalEmbedPages), {
        parse_mode: 'HTML',
        reply_markup: buildPoemsKeyboard(nextSlice, sessionId, safePage, totalEmbedPages),
    });
};

export default {
    name: POEMS_COMMAND.TG_NAME,
    arabicName: POEMS_COMMAND.NAME,
    description: POEMS_COMMAND.DESCRIPTION,
    execute: executePoems,
};