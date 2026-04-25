const { isAdmin } = require('../../utils/permissions');
const { noPerm } = require('../../utils/embeds');
const { load } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'showmoderator',
  aliases: ['showmod', 'showmods'],
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const mods = load('mods');
    const list = mods[message.guild.id] || [];
    const e    = new EmbedBuilder().setColor(COLOR.MOD).setTitle('🛡️ Liste des Modérateurs')
      .setDescription(list.length ? list.map((id, i) => `**${i+1}.** <@${id}> (\`${id}\`)`).join('\n') : 'Aucun modérateur configuré.')
      .setFooter({ text: `${list.length} modérateur(s)` });
    message.reply({ embeds: [e] });
  }
};
