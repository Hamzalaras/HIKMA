import { LINES_COMMAND, POEM_AUDIO_COMMAND, POEM_EXPLANATION_COMMAND, POEM_COMMAND, POET_COMMAND } from '../../constants/commands/poetry.commands.js';
import { getPoemExplanation } from '../../services/poemExplanation.services.js';
import { buildSlashCommand } from '../../utils/builders/slashCommands.builder.js';
import { buildPoemExplanationComponents } from '../../utils/components/poemExplanation.components.js';
import { buildPoemExplanationEmbed } from '../../utils/embeds/poemExplanation.embed.js';
import { checkUser } from '../../utils/checkUser.js';
import { POEM_EXPLANATION_COMPONENTS_IDS, POEM_EXPLANATION_SELECTOR_IDS } from '../../constants/components.js';
import { killButtons } from '../../utils/killButtons.js';
import { withTimeout } from '../../utils/withTimeout.js';
import { getAutocomplete } from '../../utils/service.helpers.js';

const data = buildSlashCommand(POEM_EXPLANATION_COMMAND);

const poemExplanationCommand = async (interaction, isOriginal, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio) => {
    let poemExplanation;

    const hasExplanation = true;
    if (isOriginal) {
        const poetId = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.POET_ID.NAME);
        const gender = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.GENDER.NAME);
        const era = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.ERA.NAME);
        const country = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.COUNTRY.NAME);
        const poemId = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.POEM_ID.NAME);
        const topic = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.TOPIC.NAME);
        const poemType = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.POEM_TYPE.NAME);
        const sea = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.SEA.NAME);
        const quafia = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.QUAFIA.NAME);
        const hasAudio = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.AUDIO.NAME);

        poemExplanation = await getPoemExplanation(poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation);
    } else {
        poemExplanation = await getPoemExplanation(poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation);
    }
    return poemExplanation;
};

const execute = async (interaction, isOriginal = true, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio) => {
    await interaction.deferReply();

    const { poemExplanationData, poemData } = await poemExplanationCommand(interaction, isOriginal, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio);

    const embed = buildPoemExplanationEmbed(poemData.poem, poemExplanationData);
    const components = buildPoemExplanationComponents(poemData.poem);

    const message = await interaction.editReply({
        content: `<@${interaction.user.id}>`,
        embeds: [embed],
        components,
    });

    if (components.length === 0) {
        return;
    }

    const collector = message.createMessageComponentCollector({
        time: 60_000,
        filter: async collectorInteraction => await checkUser(interaction, collectorInteraction).catch(() => false),
    });

    collector.on('collect', async collectorInteraction => {

        if (collectorInteraction.isStringSelectMenu()) {
            if (collectorInteraction.customId === POEM_EXPLANATION_SELECTOR_IDS.ID) {
                const selectedSection = collectorInteraction.values[0];
                const updatedEmbed = buildPoemExplanationEmbed(poemData.poem, poemExplanationData, selectedSection);
                const updatedComponents = buildPoemExplanationComponents(poemData.poem, selectedSection);

                await collectorInteraction.update({
                    embeds: [updatedEmbed],
                    components: updatedComponents,
                });
            }
            return;
        }

        switch (collectorInteraction.customId) {
            case POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_POET.ID:
                await collectorInteraction.client.commands.get(POET_COMMAND.NAME)
                    .execute(collectorInteraction, false, poemData.poem.poet.id);
                break;
            case POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_POEM.ID:
                await collectorInteraction.client.commands.get(POEM_COMMAND.NAME)
                    .execute(collectorInteraction, false, null, null, null, null, poemData.poem.id);
                break;
            case POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_LINES.ID:
                await collectorInteraction.client.commands.get(LINES_COMMAND.NAME)
                    .execute(collectorInteraction, false, null, null, null, null, poemData.poem.id);
                break;
            case POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_AUDIO.ID:
                await collectorInteraction.client.commands.get(POEM_AUDIO_COMMAND.NAME)
                    .execute(collectorInteraction, false, null, null, null, null, poemData.poem.id);
                break;
            case POEM_EXPLANATION_COMPONENTS_IDS.POEM_EXPLANATION_RANDOM.ID:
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

    const poemId = interaction.options.getString(POEM_EXPLANATION_COMMAND.OPTIONS.POEM_ID.NAME);
    if (optionName !== POEM_EXPLANATION_COMMAND.OPTIONS.POEM_ID.NAME && Boolean(poemId)) {
        await interaction.respond([]);
        return;
    }

    const choices = await withTimeout(
        signal => getAutocomplete(optionName, optionValue, signal),
        2_300,
        null,
    );

    await interaction.respond(choices.slice(0, 25));
    return;
};

export default { data, execute, autocompleteHandler };