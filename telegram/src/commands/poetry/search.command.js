import {
    SEARCH_COMMAND,
    SEARCH_COMMAND_LIMITS,
    SEARCH_COMMAND_MAX_QUERY_LENGTH,
} from '../../constants/commands/poetry.commands.js';
import { search } from '../../services/search.service.js';
import { buildSearchMessage } from '../../utils/messages/search.message.js';
import { buildSearchKeyboard } from '../../utils/keyboards/search.keyboard.js';
import { parseCommandArgs } from '../../utils/parseArgs.js';
import { runWithLoading, safeEditMessage } from '../../utils/ui.helpers.js';
import { SESSION_LOADING_PAGE_TEXT, SESSION_TIMEOUT_TEXT, SESSION_TTL_MS } from '../../constants/ui.js';

export const searchSessions = new Map();

const createSessionId = () => Math.random().toString(36).slice(2, 8);

setInterval(() => {
    const now = Date.now();
    for (const [id, session] of searchSessions) {
        if (now - session.lastAccessedAt > SESSION_TTL_MS) {
            searchSessions.delete(id);
        }
    }
}, 5 * 60 * 1000).unref();

const calcTotalPages = (total, loadedCount, perPage, hasMore) => {
    if (total != null && total > 0) {
        return Math.max(1, Math.ceil(total / perPage));
    }
    const loadedPages = Math.max(1, Math.ceil(loadedCount / perPage));
    return hasMore ? loadedPages + 1 : loadedPages;
};

const VALID_SEARCH_TARGETS = new Set(['poets', 'poems', 'lines']);

export const executeSearch = async (ctx, params = null) => {
    const filters = params ?? parseCommandArgs(ctx, 'query');
    const rawSearchIn = filters.searchIn || 'poems';

    if (!VALID_SEARCH_TARGETS.has(rawSearchIn)) {
        return ctx.reply(
            '⚠️ قيمة <code>النطاق</code> غير صالحة.\nالقيم المتاحة: <code>شعراء</code>، <code>قصائد</code>، أو <code>أبيات</code>.',
            { parse_mode: 'HTML' }
        );
    }

    const searchIn = rawSearchIn;
    const maxQueryLength = SEARCH_COMMAND_MAX_QUERY_LENGTH[searchIn] ?? 100;
    const query = (filters.query ?? '').trim().slice(0, maxQueryLength);

    if (!query) {
        return ctx.reply(
            `⚠️ يرجى كتابة النص المطلوب البحث عنه.\nمثال: <code>/${SEARCH_COMMAND.NAME} قفا نبك النطاق:أبيات</code>`,
            { parse_mode: 'HTML' }
        );
    }

    const { gender, era, country, topic, poemType, sea, quafia } = filters;

    await runWithLoading(ctx, async (target) => {
        const perPage = 6;
        const apiLimit = SEARCH_COMMAND_LIMITS[searchIn] ?? 20;
        const apiPage = 1;

        const { data, pagination } = await search(
            apiPage, apiLimit, gender, era, country, topic, poemType, sea, quafia, searchIn, query
        );

        const results = data ?? [];
        const hasMoreApi = pagination?.has_more || false;
        const apiTotal = pagination?.total ?? null;
        const totalEmbedPages = calcTotalPages(apiTotal, results.length, perPage, hasMoreApi);
        const sessionId = createSessionId();
        const now = Date.now();

        searchSessions.set(sessionId, {
            results,
            apiPage,
            apiLimit,
            perPage,
            hasMoreApi,
            apiTotal,
            totalEmbedPages,
            currentPage: 1,
            filters: { ...filters, searchIn, query },
            createdAt: now,
            lastAccessedAt: now,
        });

        const slice = results.slice(0, perPage);
        const text = buildSearchMessage(slice, query, searchIn, 1, totalEmbedPages);
        const reply_markup = buildSearchKeyboard(slice, searchIn, sessionId, 1, totalEmbedPages);

        await safeEditMessage(ctx, text, {
            parse_mode: 'HTML',
            link_preview_options: { is_disabled: true },
            reply_markup,
        }, target);
    }, '⏳ <i>جاري البحث...</i>');
};

export const handleSearchPageCallback = async (ctx, sessionId, targetPage) => {
    const session = searchSessions.get(sessionId);
    if (!session || Date.now() - session.lastAccessedAt > SESSION_TTL_MS) {
        searchSessions.delete(sessionId);
        return ctx.answerCallbackQuery({ text: SESSION_TIMEOUT_TEXT, show_alert: true });
    }

    session.lastAccessedAt = Date.now();

    const { results, perPage, apiLimit, filters } = session;
    const safePage = Math.min(Math.max(1, Number(targetPage) || 1), session.totalEmbedPages);

    if (safePage === session.currentPage) {
        return ctx.answerCallbackQuery().catch(() => {});
    }

    await ctx.answerCallbackQuery().catch(() => {});
    await safeEditMessage(ctx, SESSION_LOADING_PAGE_TEXT, { parse_mode: 'HTML' });

    while (safePage * perPage > results.length && session.hasMoreApi) {
        session.apiPage += 1;
        const { data, pagination } = await search(
            session.apiPage, apiLimit,
            filters.gender, filters.era, filters.country, filters.topic,
            filters.poemType, filters.sea, filters.quafia,
            filters.searchIn, filters.query
        );
        if (!data || data.length === 0) {
            session.hasMoreApi = false;
            break;
        }
        results.push(...data);
        session.hasMoreApi = pagination?.has_more || false;
        if (pagination?.total != null) {
            session.apiTotal = pagination.total;
        }
    }

    session.totalEmbedPages = calcTotalPages(session.apiTotal, results.length, perPage, session.hasMoreApi);
    const finalPage = Math.min(safePage, session.totalEmbedPages);
    session.currentPage = finalPage;

    const start = (finalPage - 1) * perPage;
    const nextSlice = results.slice(start, start + perPage);

    await safeEditMessage(
        ctx,
        buildSearchMessage(nextSlice, filters.query, filters.searchIn, finalPage, session.totalEmbedPages),
        {
            parse_mode: 'HTML',
            link_preview_options: { is_disabled: true },
            reply_markup: buildSearchKeyboard(nextSlice, filters.searchIn, sessionId, finalPage, session.totalEmbedPages),
        }
    );
};

export default {
    name: SEARCH_COMMAND.TG_NAME,
    arabicName: SEARCH_COMMAND.NAME,
    description: SEARCH_COMMAND.DESCRIPTION,
    execute: executeSearch,
};