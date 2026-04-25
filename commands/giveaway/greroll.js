const { EmbedBuilder } = require('discord.js');
const { isMod }  = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { COLOR }  = require('../../config');

module.exports = {
  name: 'greroll',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const msgId = args[0];
    if (!msgId) return message.reply({ embeds: [error('Usage', '`+greroll <messageId>`')] });

    const giveaways = load('giveaways');
    const gw = giveaways[message.guild.id]?.[msgId];
    if (!gw) return message.reply({ embeds: [error('Erreur', 'Giveaway introuvable.')] });

    const pool = gw.participants;
    if (!pool.length) return message.reply({ embeds: [error('Erreur', 'Aucun participant.')] });

    const newWinner = pool[Math.floor(Math.random() * pool.length)];
    message.reply({ embeds: [success('🔄 Re-roll', `Nouveau gagnant : <@${newWinner}> ! Félicitations pour **${gw.prize}** !`)] });

    try {
      const ch = await message.guild.channels.fetch(gw.channelId);
      ch.send({ content: `🔄 **Re-roll !** Nouveau gagnant : <@${newWinner}> pour **${gw.prize}** !` });
    } catch {}
  }
};
