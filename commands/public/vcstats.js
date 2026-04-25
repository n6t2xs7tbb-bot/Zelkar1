const { EmbedBuilder } = require('discord.js');
const { load } = require('../../data/db');
const { COLOR } = require('../../config');

function fmt(ms) {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${h}h ${m}m ${s}s`;
}

module.exports = {
  name: 'vcstats',
  aliases: ['voicestats'],
  async execute(message, args) {
    const member = message.mentions.members.first()
      || await message.guild.members.fetch(args[0]).catch(() => null)
      || message.member;

    const stats  = load('vcstats');
    const data   = stats[message.guild.id]?.[member.id] || { totalMs: 0, sessions: 0 };

    // Si actuellement en vocal, ajouter le temps actuel
    let current = 0;
    if (data.joinTs) current = Date.now() - data.joinTs;

    const e = new EmbedBuilder()
      .setColor(COLOR.DEFAULT)
      .setTitle(`🎙️ Stats vocales — ${member.user.tag}`)
      .setThumbnail(member.user.displayAvatarURL())
      .addFields(
        { name: '⏱️ Temps total',     value: fmt(data.totalMs + current), inline: true },
        { name: '🔢 Sessions',         value: `${data.sessions || 0}`,      inline: true },
        { name: '📡 En vocal',         value: data.joinTs ? '✅ Oui' : '❌ Non', inline: true },
      )
      .setFooter({ text: `Demandé par ${message.author.tag}` })
      .setTimestamp();

    message.reply({ embeds: [e] });
  }
};
