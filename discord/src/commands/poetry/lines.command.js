import { ComponentType } from 'discord.js';
import { getLines } from '../../services/lines.service.js';
import { getAutocomplete } from '../../utils/service.helpers.js';
import { buildLinesEmbed } from '../../utils/embeds/lines.embed.js';
import { withTimeout } from '../../utils/withTimeout.js';
import { buildSlashCommand } from '../../utils/builders/slashCommands.builder.js';
import { LINES_COMMAND } from '../../constants/commands/poetry.commands.js';
import { buildPageComponents } from '../../utils/components/page.components.js';
import { checkUser } from '../../utils/checkUser.js';
import { PAGE_COMPONENTS_IDS } from '../../constants/components.js';
import { killButtons } from '../../utils/killButtons.js';

const data = buildSlashCommand(LINES_COMMAND);

const execute = async (interaction, isOriginal = true, poetId, gender, era, country, poemId, topic, poemType, sea, quafia) => {
    await interaction.deferReply();

    if (isOriginal) {
        poetId = interaction.options.getString(LINES_COMMAND.OPTIONS.POET_ID.NAME);
        gender = interaction.options.getString(LINES_COMMAND.OPTIONS.GENDER.NAME);
        era = interaction.options.getString(LINES_COMMAND.OPTIONS.ERA.NAME);
        country = interaction.options.getString(LINES_COMMAND.OPTIONS.COUNTRY.NAME);
        poemId = interaction.options.getString(LINES_COMMAND.OPTIONS.POEM_ID.NAME);
        topic = interaction.options.getString(LINES_COMMAND.OPTIONS.TOPIC.NAME);
        poemType = interaction.options.getString(LINES_COMMAND.OPTIONS.POEM_TYPE.NAME);
        sea = interaction.options.getString(LINES_COMMAND.OPTIONS.SEA.NAME);
        quafia = interaction.options.getString(LINES_COMMAND.OPTIONS.QUAFIA.NAME);
    }

    const linesPerPage = 10;
    const apiLimit = 50;

    let currentEmbedPage = 1;
    let apiPage = 1;

    const { data: lines, pagination } = await getLines(apiPage, apiLimit, poetId, gender, era, country, poemId, topic, poemType, sea, quafia);

    let hasMoreApi = pagination?.has_more || false;
    let totalLines = pagination?.total || lines.length;

    const getTotalEmbedPages = () => Math.ceil(totalLines / linesPerPage);

    const getSlice = () => {
        const start = (currentEmbedPage - 1) * linesPerPage;
        const end = start + linesPerPage;
        return lines.slice(start, end);
    };

    const totalPages = getTotalEmbedPages();
    const embed = buildLinesEmbed(getSlice(), currentEmbedPage, totalPages);
    const components = totalPages > 1
        ? buildPageComponents(currentEmbedPage, totalPages)
        : [];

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
        time: 600_000,
        filter: async collectorInteraction => await checkUser(interaction, collectorInteraction).catch(error => false),
    });

    collector.on('collect', async (collectorInteraction) => {
        await collectorInteraction.deferUpdate();

        if (collectorInteraction.customId === PAGE_COMPONENTS_IDS.PAGE_NEXT.ID) currentEmbedPage += 1;
        if (collectorInteraction.customId === PAGE_COMPONENTS_IDS.PAGE_PREV.ID) currentEmbedPage -= 1;

        if (currentEmbedPage * linesPerPage > lines.length && hasMoreApi) {
            apiPage += 1;
            const { data, pagination } = await getLines(apiPage, apiLimit, poetId, gender, era, country, poemId, topic, poemType, sea, quafia);
            lines.push(...data);
            hasMoreApi = pagination?.has_more || false;
            totalLines = pagination?.total || totalLines;
        }

        await collectorInteraction.editReply({
            embeds: [buildLinesEmbed(getSlice(), currentEmbedPage, getTotalEmbedPages())],
            components: buildPageComponents(currentEmbedPage, getTotalEmbedPages()),
        });
    });

    collector.on('end', async () => {
        await killButtons(interaction);
    });
};

const autocompleteHandler = async (interaction) => {
    const focusedOption = interaction.options.getFocused(true);
    const optionName = focusedOption.name;
    const optionValue = focusedOption.value.trim().toLowerCase();

    const choices = await withTimeout(
                        signal => getAutocomplete(optionName, optionValue, signal),
                        2_300,
                        null
                    );
    await interaction.respond(choices.slice(0, 25));
};

export default { data, execute, autocompleteHandler };