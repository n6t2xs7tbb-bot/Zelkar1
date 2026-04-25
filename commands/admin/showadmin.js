const { isAdmin } = require('../../utils/permissions');
const { noPerm } = require('../../utils/embeds');
const { load } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'showadmin',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const admins = load('admins');
    const list   = admins[message.guild.id] || [];
    const e      = new EmbedBuilder().setColor(COLOR.ADMIN).setTitle('👑 Liste des Admins')
      .setDescription(list.length ? list.map((id, i) => `**${i+1}.** <@${id}> (\`${id}\`)`).join('\n') : 'Aucun admin configuré.')
      .setFooter({ text: `${list.length} admin(s)` });
    message.reply({ embeds: [e] });
  }
};
