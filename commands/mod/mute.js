const { isMod }   = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');
const { load, save } = require('../../data/db');
const ms = require('ms');

module.exports = {
  name: 'mute',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const reason = args.slice(1).join(' ') || 'Aucune raison';
    // Timeout 28 jours (max Discord)
    await target.timeout(28 * 24 * 60 * 60 * 1000, reason);
    message.reply({ embeds: [success('Mute', `**${target.user.tag}** a été mute.\nRaison : ${reason}`)] });
    logModeration(message.guild, { action: 'MUTE', target: target.user.tag, by: message.author.tag, reason });
  }
};
