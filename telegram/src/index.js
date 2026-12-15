import { Bot } from 'grammy';
import 'dotenv/config';
import { ping } from './utils/ping.js';
import { commandHandler } from './handlers/command.handler.js';
import { callbackHandler } from './handlers/callback.handler.js';
import { handleBotError } from './utils/errors/errorHandler.js';

ping();

const bot = new Bot(process.env.BOT_TOKEN);
bot.commands = new Map();

await commandHandler(bot);
callbackHandler(bot);

bot.catch((err) => {
    handleBotError(err.ctx, err.error);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('⚠️ [CRITICAL] Unhandled Rejection at:', promise, 'reason:', reason);
});

bot.start({
    onStart: () => console.log('Ready ~~~ !'),
});