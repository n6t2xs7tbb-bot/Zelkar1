const { isMod }   = require('../../utils/permissions');
const { error, noPerm } = require('../../utils/embeds');
const { load }    = require('../../data/db');
const { endGiveaway } = require('./gstart');

module.exports = {
  name: 'gend',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const msgId = args[0];
    if (!msgId) return message.reply({ embeds: [error('Usage', '`+gend <messageId>`')] });
    const giveaways = load('giveaways');
    const gw = giveaways[message.guild.id]?.[msgId];
    if (!gw) return message.reply({ embeds: [error('Erreur', 'Giveaway introuvable.')] });
    if (gw.status !== 'active') return message.reply({ embeds: [error('Erreur', 'Ce giveaway n\'est pas actif.')] });
    await endGiveaway(message.client, message.guild.id, gw.channelId, msgId);
    message.reply({ embeds: [{ color: 0x57F287, description: '✅ Giveaway terminé manuellement.' }] });
  }
};
