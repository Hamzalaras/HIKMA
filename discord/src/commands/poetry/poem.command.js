import { getPoem } from '../../services/poem.service.js';
import { getAutocomplete } from '../../utils/service.helpers.js';
import { buildPoemEmbed } from '../../utils/embeds/poem.embed.js';
import { withTimeout } from '../../utils/withTimeout.js';
import { buildSlashCommand } from '../../utils/builders/slashCommands.builder.js';
import { LINES_COMMAND, POEM_AUDIO_COMMAND, POEM_COMMAND, POET_COMMAND, POEM_EXPLANATION_COMMAND } from '../../constants/commands/poetry.commands.js';
import { buildPoemComponents } from '../../utils/components/poem.components.js';
import { ComponentType } from 'discord.js';
import { checkUser } from '../../utils/checkUser.js';
import { killButtons } from '../../utils/killButtons.js';
import { POEM_COMPONENTS_IDS } from '../../constants/components.js';

const data = buildSlashCommand(POEM_COMMAND);

const poemCommand = async (interaction, isOriginal, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation) => {
    let poemData;
    if (isOriginal) {
        const poetId = interaction.options.getString(POEM_COMMAND.OPTIONS.POET_ID.NAME);
        const gender = interaction.options.getString(POEM_COMMAND.OPTIONS.GENDER.NAME);
        const era = interaction.options.getString(POEM_COMMAND.OPTIONS.ERA.NAME);
        const country = interaction.options.getString(POEM_COMMAND.OPTIONS.COUNTRY.NAME);
        const poemId = interaction.options.getString(POEM_COMMAND.OPTIONS.POEM_ID.NAME);
        const topic = interaction.options.getString(POEM_COMMAND.OPTIONS.TOPIC.NAME);
        const poemType = interaction.options.getString(POEM_COMMAND.OPTIONS.POEM_TYPE.NAME);
        const sea = interaction.options.getString(POEM_COMMAND.OPTIONS.SEA.NAME);
        const quafia = interaction.options.getString(POEM_COMMAND.OPTIONS.QUAFIA.NAME);
        const hasAudio = interaction.options.getString(POEM_COMMAND.OPTIONS.AUDIO.NAME);
        const hasExplanation = interaction.options.getString(POEM_COMMAND.OPTIONS.EXPLANATION.NAME);

        poemData =  await getPoem(poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation);
    } else {
        poemData = await getPoem(poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation);
    }
    return poemData;
};

const execute = async (interaction, isOriginal = true, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation) => {
    await interaction.deferReply();

    const { poem, lines } = await poemCommand(interaction, isOriginal, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation);

    const embed = buildPoemEmbed(poem, lines);
    const components = buildPoemComponents(poem, lines.length);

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
            case POEM_COMPONENTS_IDS.POEM_POET.ID:
                await collectorInteraction.client.commands.get(POET_COMMAND.NAME)
                        .execute(collectorInteraction, false, poem.poet?.id);
                break;
            case POEM_COMPONENTS_IDS.POEM_LINES.ID:
                await collectorInteraction.client.commands.get(LINES_COMMAND.NAME)
                        .execute(collectorInteraction, false, null, null, null, null, poem.id);
                break;
            case POEM_COMPONENTS_IDS.POEM_AUDIO.ID:
                await collectorInteraction.client.commands.get(POEM_AUDIO_COMMAND.NAME)
                        .execute(collectorInteraction, false, null, null, null, null, poem.id);
                break;
            case POEM_COMPONENTS_IDS.POEM_EXPLANATION.ID:
                await collectorInteraction.client.commands.get(POEM_EXPLANATION_COMMAND.NAME)
                        .execute(collectorInteraction, false, null, null, null, null, poem.id);
                break;
            case POEM_COMPONENTS_IDS.POEM_RANDOM.ID:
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

    const poemId = interaction.options.getString(POEM_COMMAND.OPTIONS.POEM_ID.NAME);
    if (optionName !== POEM_COMMAND.OPTIONS.POEM_ID.NAME && Boolean(poemId)) {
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