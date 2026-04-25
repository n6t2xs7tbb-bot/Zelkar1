const { isAdmin, isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');
const { load, save } = require('../../data/db');
const ms = require('ms');

// ── BAN ──────────────────────────────────────────────────────────────────────
module.exports = {
  name: 'ban',
  description: 'Bannir un membre',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const reason = args.slice(1).join(' ') || 'Aucune raison';
    await target.ban({ reason, deleteMessageSeconds: 86400 });
    message.reply({ embeds: [success('Banni', `**${target.user.tag}** a été banni.\nRaison : ${reason}`)] });
    logModeration(message.guild, { action: 'BAN', target: target.user.tag, by: message.author.tag, reason });
  }
};
