const { EmbedBuilder } = require('discord.js');
const { load } = require('../../data/db');
const { COLOR } = require('../../config');

module.exports = {
  name: 'chatstats',
  aliases: ['msgstats'],
  async execute(message, args) {
    const member = message.mentions.members.first()
      || await message.guild.members.fetch(args[0]).catch(() => null)
      || message.member;

    const stats = load('chatstats');
    const data  = stats[message.guild.id]?.[member.id] || { messages: 0, chars: 0 };

    const avg = data.messages > 0 ? Math.round(data.chars / data.messages) : 0;

    // Top classement
    const guildStats = stats[message.guild.id] || {};
    const sorted = Object.entries(guildStats).sort((a, b) => b[1].messages - a[1].messages);
    const rank   = sorted.findIndex(([id]) => id === member.id) + 1;

    const e = new EmbedBuilder()
      .setColor(COLOR.DEFAULT)
      .setTitle(`💬 Stats de chat — ${member.user.tag}`)
      .setThumbnail(member.user.displayAvatarURL())
      .addFields(
        { name: '📨 Messages',         value: `${data.messages.toLocaleString()}`, inline: true },
        { name: '🔤 Caractères',       value: `${data.chars.toLocaleString()}`,    inline: true },
        { name: '📏 Moy. par message', value: `${avg} caractères`,                 inline: true },
        { name: '🏆 Classement',       value: rank > 0 ? `#${rank}` : 'N/A',       inline: true },
      )
      .setFooter({ text: `Demandé par ${message.author.tag}` })
      .setTimestamp();

    message.reply({ embeds: [e] });
  }
};
