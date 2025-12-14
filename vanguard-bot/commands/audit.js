const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const axios = require('axios');
const { getConfig } = require('../utils/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('audit')
    .setDescription('Show latest audit log entries (from your website API).'),
  async execute(interaction) {
    await interaction.deferReply({ ephemeral: true });
    const cfg = getConfig();
    try {
      const res = await axios.get(cfg.AUDIT_API_URL, { timeout: 8000 });
      const logs = Array.isArray(res.data) ? res.data : [];
      const top = logs.slice(0, 8);

      const embed = new EmbedBuilder()
        .setTitle('🛡️ Vanguard Audit Logs')
        .setDescription(top.length ? 'Latest actions:' : 'No logs returned. Make sure your API is live.')
        .addFields(
          ...top.map((l) => ({
            name: `${l.created_at ?? '—'} • ${l.admin_id ?? 'unknown'}`,
            value: `${l.action ?? '—'}`.slice(0, 1024),
            inline: false,
          }))
        );

      await interaction.editReply({ embeds: [embed] });
    } catch (e) {
      await interaction.editReply({
        content: `❌ Could not reach audit API.\nSet AUDIT_API_URL in Railway Variables.\nCurrent: ${cfg.AUDIT_API_URL}`
      });
    }
  },
};
