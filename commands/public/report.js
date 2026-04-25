const { EmbedBuilder } = require('discord.js');
const { success, error } = require('../../utils/embeds');
const { load } = require('../../data/db');
const { COLOR } = require('../../config');

module.exports = {
  name: 'report',
  async execute(message, args) {
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const reason = args.slice(1).join(' ');
    if (!reason) return message.reply({ embeds: [error('Erreur', 'Fournissez une raison.')] });

    // Envoyer dans mod-logs
    const logs = load('logs');
    const chId = logs[message.guild.id]?.['mod-logs'];
    if (chId) {
      const ch = await message.guild.channels.fetch(chId).catch(() => null);
      if (ch) {
        const e = new EmbedBuilder().setColor(COLOR.WARNING).setTitle('🚨 Signalement membre')
          .addFields(
            { name: '📌 Signalé',    value: `${target} (${target.id})`,      inline: true },
            { name: '👤 Par',        value: `${message.author} (${message.author.id})`, inline: true },
            { name: '💬 Salon',      value: `<#${message.channel.id}>`,       inline: true },
            { name: '📝 Raison',     value: reason },
          ).setTimestamp();
        ch.send({ embeds: [e] });
      }
    }
    message.reply({ embeds: [success('Signalement envoyé', `**${target.user.tag}** a été signalé à l\'équipe.`)] });
  }
};
