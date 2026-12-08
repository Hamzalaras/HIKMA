import { ComponentType } from 'discord.js';
import { HELP_SELECTOR_IDS } from '../../constants/components.js';
import { buildSlashCommand } from '../../utils/builders/slashCommands.builder.js';
import { buildHelpEmbed } from '../../utils/embeds/help.embed.js';
import { buildHelpComponents } from '../../utils/components/help.components.js';
import { checkUser } from '../../utils/checkUser.js';
import { killButtons } from '../../utils/killButtons.js';
import { HELP_COMMAND } from '../../constants/commands/utils.commands.js';

const data = buildSlashCommand(HELP_COMMAND);

const execute = async (interaction) => {
    await interaction.deferReply();

    const embed = buildHelpEmbed();
    const components = buildHelpComponents();

    const message = await interaction.editReply({
        embeds: [embed],
        components,
    });

    const collector = message.createMessageComponentCollector({
        componentType: ComponentType.StringSelect,
        time: 600_000,
        filter: async (collectorInteraction) => await checkUser(interaction, collectorInteraction).catch(() => false),
    });

    collector.on('collect', async (collectorInteraction) => {
        if (collectorInteraction.customId === HELP_SELECTOR_IDS.ID) {
            const selectedSection = collectorInteraction.values[0];

            await collectorInteraction.update({
                embeds: [buildHelpEmbed(selectedSection)],
                components: buildHelpComponents(selectedSection),
            });
        }
    });

    collector.on('end', async () => {
        await killButtons(interaction);
    });
};

export default { data, execute };