const { isAdmin } = require('../../utils/permissions');
const { noPerm } = require('../../utils/embeds');
const { load } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'showwl',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const wl   = load('whitelist');
    const list = wl[message.guild.id] || [];
    const e    = new EmbedBuilder().setColor(COLOR.SUCCESS).setTitle('✅ Whitelist')
      .setDescription(list.length ? list.map((id, i) => `**${i+1}.** \`${id}\``).join('\n') : 'Aucun utilisateur whitelisté.')
      .setFooter({ text: `${list.length} entrée(s)` });
    message.reply({ embeds: [e] });
  }
};
