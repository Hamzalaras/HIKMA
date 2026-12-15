import { LINES_COMMAND } from '../../constants/commands/poetry.commands.js';
import { getLines } from '../../services/lines.service.js';
import { buildLinesMessage } from '../../utils/messages/lines.message.js';
import { appendPageButtons } from '../../utils/keyboards/page.keyboard.js';
import { InlineKeyboard } from 'grammy';
import { parseCommandArgs } from '../../utils/parseArgs.js';
import { runWithLoading, safeEditMessage } from '../../utils/ui.helpers.js';
import { SESSION_LOADING_PAGE_TEXT, SESSION_TIMEOUT_TEXT, SESSION_TTL_MS } from '../../constants/ui.js';

export const linesSessions = new Map();

const createSessionId = () => Math.random().toString(36).slice(2, 8);

setInterval(() => {
    const now = Date.now();
    for (const [id, session] of linesSessions) {
        if (now - session.lastAccessedAt > SESSION_TTL_MS) {
            linesSessions.delete(id);
        }
    }
}, 5 * 60 * 1000).unref();

const buildLinesKeyboard = (sessionId, currentPage, totalPages) => {
    if (totalPages <= 1) return undefined;
    return appendPageButtons(new InlineKeyboard(), 'lns', sessionId, currentPage, totalPages);
};

export const executeLines = async (ctx, params = null) => {
    const filters = params ?? parseCommandArgs(ctx, 'poemId');
    const { poetId, gender, era, country, poemId, topic, poemType, sea, quafia } = filters;

    await runWithLoading(ctx, async (target) => {
        const linesPerPage = 8;
        const apiLimit = 50;
        const apiPage = 1;

        const { data: lines, pagination } = await getLines(
            apiPage, apiLimit, poetId, gender, era, country, poemId, topic, poemType, sea, quafia
        );

        const totalLines = pagination?.total || lines.length;
        const totalPages = Math.max(1, Math.ceil(totalLines / linesPerPage));
        const sessionId = createSessionId();
        const now = Date.now();

        linesSessions.set(sessionId, {
            lines,
            apiPage,
            apiLimit,
            linesPerPage,
            hasMoreApi: pagination?.has_more || false,
            totalPages,
            currentPage: 1,
            filters,
            createdAt: now,
            lastAccessedAt: now,
        });

        const slice = lines.slice(0, linesPerPage);
        const text = buildLinesMessage(slice, 1, totalPages);
        const reply_markup = buildLinesKeyboard(sessionId, 1, totalPages);

        await safeEditMessage(ctx, text, { parse_mode: 'HTML', reply_markup }, target);
    }, '⏳ <i>جاري جلب الأبيات...</i>');
};

export const handleLinesPageCallback = async (ctx, sessionId, targetPage) => {
    const session = linesSessions.get(sessionId);
    if (!session || Date.now() - session.lastAccessedAt > SESSION_TTL_MS) {
        linesSessions.delete(sessionId);
        return ctx.answerCallbackQuery({ text: SESSION_TIMEOUT_TEXT, show_alert: true });
    }

    session.lastAccessedAt = Date.now();

    const { lines, linesPerPage, apiLimit, totalPages, filters } = session;
    const safePage = Math.min(Math.max(1, Number(targetPage) || 1), totalPages);

    if (safePage === session.currentPage) {
        return ctx.answerCallbackQuery().catch(() => {});
    }

    await ctx.answerCallbackQuery().catch(() => {});
    await safeEditMessage(ctx, SESSION_LOADING_PAGE_TEXT, { parse_mode: 'HTML' });

    while (safePage * linesPerPage > lines.length && session.hasMoreApi) {
        session.apiPage += 1;
        const { data, pagination } = await getLines(
            session.apiPage, apiLimit,
            filters.poetId, filters.gender, filters.era, filters.country,
            filters.poemId, filters.topic, filters.poemType, filters.sea, filters.quafia
        );
        if (!data || data.length === 0) {
            session.hasMoreApi = false;
            break;
        }
        lines.push(...data);
        session.hasMoreApi = pagination?.has_more || false;
    }

    session.currentPage = safePage;
    const start = (safePage - 1) * linesPerPage;
    const nextSlice = lines.slice(start, start + linesPerPage);

    await safeEditMessage(ctx, buildLinesMessage(nextSlice, safePage, totalPages), {
        parse_mode: 'HTML',
        reply_markup: buildLinesKeyboard(sessionId, safePage, totalPages),
    });
};

export default {
    name: LINES_COMMAND.TG_NAME,
    arabicName: LINES_COMMAND.NAME,
    description: LINES_COMMAND.DESCRIPTION,
    execute: executeLines,
};