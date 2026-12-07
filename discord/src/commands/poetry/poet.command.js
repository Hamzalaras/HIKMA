import { ComponentType } from 'discord.js';
import { getPoet } from '../../services/poet.service.js';
import { getAutocomplete } from '../../utils/service.helpers.js';
import { buildPoetEmbed } from '../../utils/embeds/poet.embed.js';
import { withTimeout } from '../../utils/withTimeout.js';
import { buildPoetComponents } from '../../utils/components/poet.components.js';
import { checkUser } from '../../utils/checkUser.js';
import { POET_COMPONENTS_IDS } from '../../constants/components.js';
import { LINES_COMMAND, POEMS_COMMAND, POET_COMMAND } from '../../constants/commands/poetry.commands.js';
import { buildSlashCommand } from '../../utils/builders/slashCommands.builder.js';
import { killButtons } from '../../utils/killButtons.js';

const data = buildSlashCommand(POET_COMMAND);

const poetCommand = async (interaction, isOriginal, poetId, gender, era, country) => {
    let poet;
    if (isOriginal) {
        const poetId = interaction.options.getString(POET_COMMAND.OPTIONS.POET_ID.NAME);
        const gender = interaction.options.getString(POET_COMMAND.OPTIONS.GENDER.NAME);
        const era = interaction.options.getString(POET_COMMAND.OPTIONS.ERA.NAME);
        const country = interaction.options.getString(POET_COMMAND.OPTIONS.COUNTRY.NAME);

        poet = await getPoet(poetId, gender, era, country);
    } else {
        poet = await getPoet(poetId, gender, era, country);
    }
    return poet;
};

const execute = async (interaction, isOriginal = true, poetId, gender, era, country) => {
    await interaction.deferReply();

    const poet = await poetCommand(interaction, isOriginal, poetId, gender, era, country);

    const poetEmbed = buildPoetEmbed(poet);
    const components = buildPoetComponents(poet);

    const message = await interaction.editReply({
        content: `<@${interaction.user.id}>`,
        embeds: [poetEmbed],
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
            case POET_COMPONENTS_IDS.POET_POEMS.ID:
                await collectorInteraction.client.commands.get(POEMS_COMMAND.NAME)
                        .execute(collectorInteraction, false, poet.id);
                break;
            case POET_COMPONENTS_IDS.POET_LINES.ID:
                await collectorInteraction.client.commands.get(LINES_COMMAND.NAME)
                        .execute(collectorInteraction, false, poet.id);
                break;
            case POET_COMPONENTS_IDS.POET_RANDOM.ID:
                await execute(collectorInteraction, false)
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

    const poetId = interaction.options.getString(POET_COMMAND.OPTIONS.POET_ID.NAME);

    if (optionName !== POET_COMMAND.OPTIONS.POET_ID.NAME && Boolean(poetId)) {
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

export default { data, execute, autocompleteHandler, poetCommand };