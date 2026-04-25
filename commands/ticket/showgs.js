const { isAdmin } = require('../../utils/permissions');
const { noPerm } = require('../../utils/embeds');
const { load } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'showgs',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const gs   = load('gspanel');
    const list = gs[message.guild.id]?.roles || [];
    const e    = new EmbedBuilder().setColor(COLOR.TICKET).setTitle('🎫 Équipe Support')
      .setDescription(list.length ? list.map((id, i) => `**${i+1}.** <@${id}> (\`${id}\`)`).join('\n') : 'Aucun support configuré.')
      .setFooter({ text: `${list.length} membre(s)/rôle(s)` });
    message.reply({ embeds: [e] });
  }
};
