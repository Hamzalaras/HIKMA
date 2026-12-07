import { buildSlashCommand } from '../../utils/builders/slashCommands.builder.js';
import { POEM_COMMAND, POEMS_COMMAND } from '../../constants/commands/poetry.commands.js';
import { withTimeout } from '../../utils/withTimeout.js';
import { getAutocomplete } from '../../utils/service.helpers.js';
import { getPoems } from '../../services/poems.services.js';
import { buildPoemsEmbed } from '../../utils/embeds/poems.embed.js';
import { buildPageComponents } from '../../utils/components/page.components.js';
import { checkUser } from '../../utils/checkUser.js';
import { PAGE_COMPONENTS_IDS, POEMS_COMPONENTS_IDS } from '../../constants/components.js';
import { killButtons } from '../../utils/killButtons.js';
import { buildPoemsSelector } from '../../utils/components/poems.components.js';

const data = buildSlashCommand(POEMS_COMMAND);

const execute = async (interaction, isOriginal = true, poetId, gender, era, country, topic, poemType, sea, quafia, hasAudio, hasExplanation) => {
    await interaction.deferReply();

    if (isOriginal) {
        poetId = interaction.options.getString(POEMS_COMMAND.OPTIONS.POET_ID.NAME);
        gender = interaction.options.getString(POEMS_COMMAND.OPTIONS.GENDER.NAME);
        era = interaction.options.getString(POEMS_COMMAND.OPTIONS.ERA.NAME);
        country = interaction.options.getString(POEMS_COMMAND.OPTIONS.COUNTRY.NAME);
        topic = interaction.options.getString(POEMS_COMMAND.OPTIONS.TOPIC.NAME);
        poemType = interaction.options.getString(POEMS_COMMAND.OPTIONS.POEM_TYPE.NAME);
        sea = interaction.options.getString(POEMS_COMMAND.OPTIONS.SEA.NAME);
        quafia = interaction.options.getString(POEMS_COMMAND.OPTIONS.QUAFIA.NAME);
        hasAudio = interaction.options.getString(POEMS_COMMAND.OPTIONS.AUDIO.NAME);
        hasExplanation = interaction.options.getString(POEMS_COMMAND.OPTIONS.EXPLANATION.NAME);
    }

    const poemsPerPage = 8;
    const apiLimit = 20;

    let currentEmbedPage = 1;
    let apiPage = 1;

    const { data: poems, pagination } = await getPoems(apiPage, apiLimit, poetId, gender, era, country, topic, poemType, sea, quafia, hasAudio, hasExplanation);

    let hasMoreApi = pagination?.has_more || false;

    const totalEmbedPages = Math.ceil((pagination?.total || poems.length) / poemsPerPage);

    const getSlice = () => {
        const start = (currentEmbedPage - 1) * poemsPerPage;
        const end = start + poemsPerPage;
        return poems.slice(start, end);
    };

    const currentSlice = getSlice();
    const embed = buildPoemsEmbed(currentSlice, currentEmbedPage, totalEmbedPages);
    const pageComponents = totalEmbedPages > 1
        ? buildPageComponents(currentEmbedPage, totalEmbedPages)
        : [];
    const components = [buildPoemsSelector(currentSlice), ...pageComponents]

    const message = await interaction.editReply({
        content: `<@${interaction.user.id}>`,
        embeds: [embed],
        components,
    });

    const collector = message.createMessageComponentCollector({
        time: 600_000,
        filter: async collectorInteraction => await checkUser(interaction, collectorInteraction).catch(() => false),
    });

    collector.on('collect', async (collectorInteraction) => {
        if (collectorInteraction.customId === POEMS_COMPONENTS_IDS.ID) {
            const selectedPoemId = collectorInteraction.values[0];
            await collectorInteraction.client.commands.get(POEM_COMMAND.NAME)
                    .execute(collectorInteraction, false, null, null, null, null, selectedPoemId);
            return;
        }

        if (pageComponents.length === 0) {
            return;
        }

        await collectorInteraction.deferUpdate();

        if (collectorInteraction.customId === PAGE_COMPONENTS_IDS.PAGE_NEXT.ID) currentEmbedPage += 1;
        if (collectorInteraction.customId === PAGE_COMPONENTS_IDS.PAGE_PREV.ID) currentEmbedPage -= 1;

        if (currentEmbedPage * poemsPerPage > poems.length && hasMoreApi) {
            const { data, pagination } = await getPoems(++apiPage, apiLimit, poetId, gender, era, country, topic, poemType, sea, quafia, hasAudio, hasExplanation);
            poems.push(...data);
            hasMoreApi = pagination?.has_more || false;
        }

        const nextSlice = getSlice();
        await collectorInteraction.editReply({
            embeds: [buildPoemsEmbed(nextSlice, currentEmbedPage, totalEmbedPages)],
            components: [buildPoemsSelector(nextSlice), ...buildPageComponents(currentEmbedPage, totalEmbedPages)],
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