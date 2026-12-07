import { getSingleLine } from '../../services/line.services.js';
import { getAutocomplete } from '../../utils/service.helpers.js';
import { withTimeout } from '../../utils/withTimeout.js';
import { buildSlashCommand } from '../../utils/builders/slashCommands.builder.js';
import { LINE_COMMAND, POEM_COMMAND, POET_COMMAND } from '../../constants/commands/poetry.commands.js';
import { buildSingleLineEmbed } from '../../utils/embeds/line.embed.js';
import { buildSingleLineComponents } from '../../utils/components/line.components.js';
import { ComponentType } from 'discord.js';
import { checkUser } from '../../utils/checkUser.js';
import { killButtons } from '../../utils/killButtons.js';
import { LINE_COMPONENTS_IDS } from '../../constants/components.js';

const data = buildSlashCommand(LINE_COMMAND);

const lineCommand = async (interaction, isOriginal, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, lineId) => {
    let line;
    if (isOriginal) {
        const poetId = interaction.options.getString(LINE_COMMAND.OPTIONS.POET_ID.NAME);
        const gender = interaction.options.getString(LINE_COMMAND.OPTIONS.GENDER.NAME);
        const era = interaction.options.getString(LINE_COMMAND.OPTIONS.ERA.NAME);
        const country = interaction.options.getString(LINE_COMMAND.OPTIONS.COUNTRY.NAME);
        const poemId = interaction.options.getString(LINE_COMMAND.OPTIONS.POEM_ID.NAME);
        const topic = interaction.options.getString(LINE_COMMAND.OPTIONS.TOPIC.NAME);
        const poemType = interaction.options.getString(LINE_COMMAND.OPTIONS.POEM_TYPE.NAME);
        const sea = interaction.options.getString(LINE_COMMAND.OPTIONS.SEA.NAME);
        const quafia = interaction.options.getString(LINE_COMMAND.OPTIONS.QUAFIA.NAME);
        const lineId = interaction.options.getString(LINE_COMMAND.OPTIONS.LINE_ID.NAME);

        line =  await getSingleLine(poetId, gender, era, country, poemId, topic, poemType, sea, quafia, lineId);
    } else {
        line = await getSingleLine(poetId, gender, era, country, poemId, topic, poemType, sea, quafia, lineId);
    }
    return line;
};

const execute = async (interaction, isOriginal = true, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, lineId) => {
    await interaction.deferReply();

    const line = await lineCommand(interaction, isOriginal, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, lineId);

    const embed = buildSingleLineEmbed(line);
    const components = buildSingleLineComponents(line);

    const message = await interaction.editReply({
        content: `<@${interaction.user.id}>`,
        embeds: [embed],
        components,
    });

    if (components.length === 0) {
        return;
    }

    const collector = message.createMessageComponentCollector({
        componentType: ComponentType.Button,
        time: 60_000,
        filter: async collectorInteraction => await checkUser(interaction, collectorInteraction).catch(error => false),
    });

    collector.on('collect', async collectorInteraction => {
        switch (collectorInteraction.customId) {
            case LINE_COMPONENTS_IDS.LINE_POET.ID:
                await collectorInteraction.client.commands.get(POET_COMMAND.NAME)
                        .execute(collectorInteraction, false, line.poet?.id);
                break;
            case LINE_COMPONENTS_IDS.LINE_POEM.ID:
                await collectorInteraction.client.commands.get(POEM_COMMAND.NAME)
                        .execute(collectorInteraction, false, null, null, null, null, line.poem?.id);
                break;
            case LINE_COMPONENTS_IDS.LINE_RANDOM.ID:
                await execute(collectorInteraction, false);
                break;
        }
        await killButtons(interaction);
        collector.stop();
    });

    collector.on('end', async () => {
        await killButtons(interaction);
    });
};

const autocompleteHandler = async (interaction) => {
    const focusedOption = interaction.options.getFocused(true);
    const optionName = focusedOption.name;
    const optionValue = focusedOption.value.trim().toLowerCase();

    const lineId = interaction.options.getString(LINE_COMMAND.OPTIONS.LINE_ID.NAME);
    if (optionName !== LINE_COMMAND.OPTIONS.LINE_ID.NAME && Boolean(lineId)) {
        await interaction.respond([]);
        return;
    }

    const choices = await withTimeout(
                        signal => getAutocomplete(optionName, optionValue, signal),
                        2_300,
                        null,
                    );

    await interaction.respond(choices.slice(0, 25));
};

export default { data, execute, autocompleteHandler };