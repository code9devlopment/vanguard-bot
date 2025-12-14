const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { getConfig } = require('../utils/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('report')
    .setDescription('Open the Vanguard report form.'),
  async execute(interaction) {
    const cfg = getConfig();
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Submit Report').setURL(cfg.REPORT_URL),
    );
    await interaction.reply({ content: '📜 Submit a report using the button below:', components: [row], ephemeral: true });
  },
};
