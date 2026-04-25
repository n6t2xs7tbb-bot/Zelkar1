const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'userinfo',
  aliases: ['ui', 'whois'],
  async execute(message, args) {
    const member = message.mentions.members.first()
      || await message.guild.members.fetch(args[0]).catch(() => null)
      || message.member;

    const roles = member.roles.cache.filter(r => r.id !== message.guild.id)
      .sort((a, b) => b.position - a.position)
      .map(r => `${r}`).slice(0, 10).join(', ') || 'Aucun';

    const flags = member.user.flags?.toArray().join(', ') || 'Aucun';

    const e = new EmbedBuilder()
      .setColor(member.displayHexColor || COLOR.DEFAULT)
      .setTitle(`👤 ${member.user.tag}`)
      .setThumbnail(member.user.displayAvatarURL({ size: 512 }))
      .addFields(
        { name: '🆔 ID',           value: member.id,                                                             inline: true },
        { name: '📅 Compte créé',  value: `<t:${Math.floor(member.user.createdTimestamp/1000)}:R>`,              inline: true },
        { name: '📥 A rejoint',    value: `<t:${Math.floor(member.joinedTimestamp/1000)}:R>`,                    inline: true },
        { name: '🤖 Bot',          value: member.user.bot ? 'Oui' : 'Non',                                       inline: true },
        { name: '💎 Boost depuis', value: member.premiumSince ? `<t:${Math.floor(member.premiumSinceTimestamp/1000)}:R>` : 'Non',  inline: true },
        { name: '🏷️ Pseudo',       value: member.nickname || 'Aucun',                                            inline: true },
        { name: `🎭 Rôles (${member.roles.cache.size - 1})`, value: roles },
        { name: '🏅 Badges',       value: flags },
      )
      .setFooter({ text: `Demandé par ${message.author.tag}` })
      .setTimestamp();

    message.reply({ embeds: [e] });
  }
};
