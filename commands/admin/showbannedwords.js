const { isAdmin } = require('../../utils/permissions');
const { noPerm } = require('../../utils/embeds');
const { load } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'showbannedwords',
  aliases: ['bannedwords'],
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const cfg  = load('slowmode');
    const list = cfg[message.guild.id]?.bannedWords || [];
    const e    = new EmbedBuilder().setColor(COLOR.ERROR).setTitle('🚫 Mots bannis')
      .setDescription(list.length ? list.map((w, i) => `**${i+1}.** ||${w}||`).join('\n') : 'Aucun mot banni.')
      .setFooter({ text: `${list.length} mot(s) banni(s)` });
    message.reply({ embeds: [e] });
  }
};
