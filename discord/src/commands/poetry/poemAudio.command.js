import { ComponentType } from 'discord.js';
import { LINES_COMMAND, POEM_AUDIO_COMMAND, POEM_COMMAND, POET_COMMAND, POEM_EXPLANATION_COMMAND } from '../../constants/commands/poetry.commands.js';
import { getPoemAudio } from '../../services/poemAudio.services.js';
import { buildPoemAudioAttachment } from '../../utils/attachments/poemAudio.attachments.js';
import { buildSlashCommand } from '../../utils/builders/slashCommands.builder.js';
import { buildPoemAudioComponents } from '../../utils/components/poemAudio.components.js';
import { buildPoemAudioEmbed } from '../../utils/embeds/poemAudio.embed.js';
import { checkUser } from '../../utils/checkUser.js';
import { POEM_AUDIO_COMPONENTS_IDS } from '../../constants/components.js';
import { killButtons } from '../../utils/killButtons.js';
import { withTimeout } from '../../utils/withTimeout.js';
import { getAutocomplete } from '../../utils/service.helpers.js';

const data = buildSlashCommand(POEM_AUDIO_COMMAND);

const poemAudioCommand = async (interaction, isOriginal, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasExplanation) => {
    let poemAudio;

    const hasAudio = true;
    if (isOriginal) {
        const poetId = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.POET_ID.NAME);
        const gender = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.GENDER.NAME);
        const era = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.ERA.NAME);
        const country = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.COUNTRY.NAME);
        const poemId = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.POEM_ID.NAME);
        const topic = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.TOPIC.NAME);
        const poemType = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.POEM_TYPE.NAME);
        const sea = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.SEA.NAME);
        const quafia = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.QUAFIA.NAME);
        const hasExplanation = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.EXPLANATION.NAME);

        poemAudio =  await getPoemAudio(poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation);
    } else {
        poemAudio = await getPoemAudio(poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasAudio, hasExplanation);
    }
    return poemAudio;
};

const execute = async (interaction, isOriginal = true, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasExplanation) => {
    await interaction.deferReply();

    const { poemAudioData, poemData } = await poemAudioCommand(interaction, isOriginal, poetId, gender, era, country, poemId, topic, poemType, sea, quafia, hasExplanation);

    const embed = buildPoemAudioEmbed(poemData.poem, poemAudioData.duration);
    const components = buildPoemAudioComponents(poemData.poem);
    const files = buildPoemAudioAttachment(poemData.poem, poemAudioData.audio_url);

    const message = await interaction.editReply({
        content: `<@${interaction.user.id}>`,
        embeds: [embed],
        files,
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
            case POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_POET.ID:
                await collectorInteraction.client.commands.get(POET_COMMAND.NAME)
                        .execute(collectorInteraction, false, poemData.poem.poet.id);
                break;
            case POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_POEM.ID:
                await collectorInteraction.client.commands.get(POEM_COMMAND.NAME)
                        .execute(collectorInteraction, false, null, null, null, null, poemData.poem.id);
                break;
            case POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_LINES.ID:
                await collectorInteraction.client.commands.get(LINES_COMMAND.NAME)
                        .execute(collectorInteraction, false, null, null, null, null, poemData.poem.id);
                break;
            case POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_EXPLANATION.ID:
                await collectorInteraction.client.commands.get(POEM_EXPLANATION_COMMAND.NAME)
                        .execute(collectorInteraction, false, null, null, null, null, poemData.poem.id);
                break;
            case POEM_AUDIO_COMPONENTS_IDS.POEM_AUDIO_RANDOM.ID:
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

    const poemId = interaction.options.getString(POEM_AUDIO_COMMAND.OPTIONS.POEM_ID.NAME);
    if (optionName !== POEM_AUDIO_COMMAND.OPTIONS.POEM_ID.NAME && Boolean(poemId)) {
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