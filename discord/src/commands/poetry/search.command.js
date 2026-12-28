import {
    LINE_COMMAND,
    POEM_COMMAND,
    POET_COMMAND,
    SEARCH_COMMAND,
    SEARCH_COMMAND_LIMITS,
    SEARCH_COMMAND_MAX_QUERY_LENGTH,
} from '../../constants/commands/poetry.commands.js';
import { PAGE_COMPONENTS_IDS, SEARCH_COMPONENTS_IDS } from '../../constants/components.js';
import { search } from '../../services/search.service.js';
import { buildSlashCommand } from '../../utils/builders/slashCommands.builder.js';
import { checkUser } from '../../utils/checkUser.js';
import { buildPageComponents } from '../../utils/components/page.components.js';
import { buildSearchSelector } from '../../utils/components/search.components.js';
import { buildSearchCommandEmbed } from '../../utils/embeds/search.embed.js';
import { killButtons } from '../../utils/killButtons.js';
import { getAutocomplete } from '../../utils/service.helpers.js';
import { withTimeout } from '../../utils/withTimeout.js';

const data = buildSlashCommand(SEARCH_COMMAND);

const execute = async (interaction) => {
    await interaction.deferReply();

    const gender = interaction.options.getString(SEARCH_COMMAND.OPTIONS.GENDER.NAME);
    const era = interaction.options.getString(SEARCH_COMMAND.OPTIONS.ERA.NAME);
    const country = interaction.options.getString(SEARCH_COMMAND.OPTIONS.COUNTRY.NAME);
    const topic = interaction.options.getString(SEARCH_COMMAND.OPTIONS.TOPIC.NAME);
    const poemType = interaction.options.getString(SEARCH_COMMAND.OPTIONS.POEM_TYPE.NAME);
    const sea = interaction.options.getString(SEARCH_COMMAND.OPTIONS.SEA.NAME);
    const quafia = interaction.options.getString(SEARCH_COMMAND.OPTIONS.QUAFIA.NAME);
    const searchIn = interaction.options.getString(SEARCH_COMMAND.OPTIONS.SEARCH_IN.NAME);
    const query = interaction.options.getString(SEARCH_COMMAND.OPTIONS.QUERY.NAME)
        .slice(0, SEARCH_COMMAND_MAX_QUERY_LENGTH[searchIn]);

    const dataPerPage = 8;
    const apiLimit = SEARCH_COMMAND_LIMITS[searchIn];

    let currentEmbedPage = 1;
    let apiPage = 1;

    const { data: results, pagination } = await search(apiPage, apiLimit, gender, era, country, topic, poemType, sea, quafia, searchIn, query);

    let hasMoreApi = pagination?.has_more || false;
    const totalEmbedPages = Math.ceil((pagination?.total || results.length) / dataPerPage);

    const getSlice = () => {
        const start = (currentEmbedPage - 1) * dataPerPage;
        return results.slice(start, start + dataPerPage);
    };

    const currentSlice = getSlice();
    const embed = buildSearchCommandEmbed(currentSlice, query, searchIn, currentEmbedPage, totalEmbedPages);
    const pageComponents = totalEmbedPages > 1
        ? buildPageComponents(currentEmbedPage, totalEmbedPages)
        : [];
    const components = [buildSearchSelector(currentSlice), ...pageComponents];

    const message = await interaction.editReply({
        content: `<@${interaction.user.id}>`,
        embeds: [embed],
        components,
    });

    if (components.length === 0) return;

    const collector = message.createMessageComponentCollector({
        time: 600_000,
        filter: async collectorInteraction => await checkUser(interaction, collectorInteraction).catch(() => false),
    });

    collector.on('collect', async (collectorInteraction) => {
        if (collectorInteraction.customId === SEARCH_COMPONENTS_IDS.ID) {
            const selectedId = collectorInteraction.values[0];

            switch (searchIn) {
                case 'poets':
                    await collectorInteraction.client.commands.get(POET_COMMAND.NAME)
                        .execute(collectorInteraction, false, selectedId);
                    break;
                case 'poems':
                    await collectorInteraction.client.commands.get(POEM_COMMAND.NAME)
                        .execute(collectorInteraction, false, null, null, null, null, selectedId);
                    break;
                case 'lines':
                    await collectorInteraction.client.commands.get(LINE_COMMAND.NAME)
                        .execute(collectorInteraction, false, null, null, null, null, null, null, null, null, null, selectedId);
                    break;
            }
            return;
        }

        if (pageComponents.length === 0) {
            return;
        }

        await collectorInteraction.deferUpdate();

        if (collectorInteraction.customId === PAGE_COMPONENTS_IDS.PAGE_NEXT.ID) currentEmbedPage += 1;
        if (collectorInteraction.customId === PAGE_COMPONENTS_IDS.PAGE_PREV.ID) currentEmbedPage -= 1;

        while (currentEmbedPage * dataPerPage > results.length && hasMoreApi) {
            const { data: moreResults, pagination: nextPagination } = await search(
                ++apiPage,
                apiLimit,
                gender,
                era,
                country,
                topic,
                poemType,
                sea,
                quafia,
                searchIn,
                query
            );
            results.push(...moreResults);
            hasMoreApi = moreResults.length > 0 && (nextPagination?.has_more || false);
        }

        const nextSlice = getSlice();
        const nextComponents = [
            ...(nextSlice.length > 0 ? [buildSearchSelector(nextSlice)] : []),
            ...buildPageComponents(currentEmbedPage, totalEmbedPages),
        ];

        await collectorInteraction.editReply({
            embeds: [buildSearchCommandEmbed(nextSlice, query, searchIn, currentEmbedPage, totalEmbedPages)],
            components: nextComponents,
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

    await interaction.respond((choices ?? []).slice(0, 25));
};

export default { data, execute, autocompleteHandler };