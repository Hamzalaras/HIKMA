import { readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const commandsPath = join(__dirname, '..', 'commands');

export async function commandHandler(bot) {
    const folders = await readdir(commandsPath);
    const arabicCommands = new Map();

    for (const folder of folders) {
        if (folder === 'owner') continue;

        const folderPath = join(commandsPath, folder);
        const files = (await readdir(folderPath)).filter((f) => f.endsWith('.js'));

        for (const file of files) {
            const fileUrl = pathToFileURL(join(folderPath, file)).href;
            const { default: command } = await import(fileUrl);

            if (!command?.name || !command?.execute) continue;

            bot.commands.set(command.name, command);
            bot.command(command.name, (ctx) => command.execute(ctx));

            if (command.arabicName) {
                arabicCommands.set(command.arabicName, command);
            }
        }
    }

    bot.on('message:text', async (ctx, next) => {
        const text = ctx.message.text.trim();
        if (!text.startsWith('/')) return next();

        const [rawCmd, ...rest] = text.slice(1).split(/\s+/);
        const cmdName = rawCmd.split('@')[0];
        const command = arabicCommands.get(cmdName);

        if (!command) return next();

        ctx.match = rest.join(' ');
        await command.execute(ctx);
    });

    const menuCommands = [...bot.commands.values()]
        .filter((cmd) => cmd.description)
        .map((cmd) => ({ command: cmd.name, description: cmd.description }));

    if (menuCommands.length) {
        await bot.api.setMyCommands(menuCommands);
    }
}