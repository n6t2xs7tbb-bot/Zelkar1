const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'ping',
  async execute(message) {
    const sent = await message.reply({ embeds: [{ color: COLOR.DEFAULT, description: '🏓 Calcul...' }] });
    const ping  = sent.createdTimestamp - message.createdTimestamp;
    const ws    = message.client.ws.ping;
    sent.edit({ embeds: [new EmbedBuilder().setColor(COLOR.SUCCESS).setTitle('🏓 Pong!')
      .addFields(
        { name: '📡 Latence bot', value: `${ping}ms`,       inline: true },
        { name: '💓 WebSocket',   value: `${ws}ms`,          inline: true },
        { name: '📶 Statut',      value: ping < 100 ? '🟢 Excellent' : ping < 200 ? '🟡 Bon' : '🔴 Lent', inline: true },
      )] });
  }
};
