const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getConfig } = require('../utils/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('status')
    .setDescription('Show Vanguard Systems status + key links.'),
  async execute(interaction) {
    const cfg = getConfig();
    const embed = new EmbedBuilder()
      .setTitle('🛡️ Vanguard Systems')
      .setDescription('Vanguard is online and operational.')
      .addFields(
        { name: 'Important Links', value: cfg.LINKS_URL, inline: false },
        { name: 'Docs', value: cfg.DOCS_URL, inline: false },
        { name: 'Status', value: cfg.STATUS_URL, inline: false },
        { name: 'Transparency', value: cfg.TRANSPARENCY_URL, inline: false },
      );
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
