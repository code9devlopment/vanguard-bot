const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { getConfig } = require('../utils/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('appeal')
    .setDescription('Open the Vanguard appeal form.'),
  async execute(interaction) {
    const cfg = getConfig();
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('Submit Appeal').setURL(cfg.APPEAL_URL),
    );
    await interaction.reply({ content: '🧾 Submit an appeal using the button below:', components: [row], ephemeral: true });
  },
};
