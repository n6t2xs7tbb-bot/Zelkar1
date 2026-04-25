const { EmbedBuilder } = require('discord.js');
const { isMod }  = require('../../utils/permissions');
const { noPerm } = require('../../utils/embeds');
const { load }   = require('../../data/db');
const { COLOR }  = require('../../config');

module.exports = {
  name: 'glist',
  async execute(message) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const giveaways = load('giveaways');
    const all       = giveaways[message.guild.id] || {};
    const active    = Object.entries(all).filter(([, g]) => g.status === 'active');

    const e = new EmbedBuilder().setColor(COLOR.GIVEAWAY).setTitle('🎉 Giveaways actifs')
      .setDescription(active.length
        ? active.map(([id, g]) => `**${g.prize}** — ${g.winners} gagnant(s)\n↳ Fin : <t:${Math.floor(g.endsAt/1000)}:R> | Participants : ${g.participants.length} | ID : \`${id}\``).join('\n\n')
        : 'Aucun giveaway actif.')
      .setFooter({ text: `${active.length} giveaway(s) actif(s)` });
    message.reply({ embeds: [e] });
  }
};
