const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { getConfig } = require('../utils/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('links')
    .setDescription('Show buttons for Vanguard Systems links.'),
  async execute(interaction) {
    const cfg = getConfig();
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Important Links').setURL(cfg.LINKS_URL),
      new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Docs').setURL(cfg.DOCS_URL),
      new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Status').setURL(cfg.STATUS_URL),
      new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Transparency').setURL(cfg.TRANSPARENCY_URL),
    );
    await interaction.reply({ content: '🛡️ Vanguard Systems Links', components: [row], ephemeral: true });
  },
};
