const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');
const ms = require('ms');

module.exports = {
  name: 'tempban',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const duration = ms(args[1]);
    if (!duration) return message.reply({ embeds: [error('Erreur', 'Durée invalide. Ex: 1h, 2d, 30m')] });
    const reason = args.slice(2).join(' ') || 'Aucune raison';
    await target.ban({ reason, deleteMessageSeconds: 86400 });
    setTimeout(async () => {
      await message.guild.members.unban(target.id).catch(() => {});
    }, duration);
    message.reply({ embeds: [success('Ban temporaire', `**${target.user.tag}** banni pour **${args[1]}**.\nRaison : ${reason}`)] });
    logModeration(message.guild, { action: 'TEMPBAN', target: target.user.tag, by: message.author.tag, reason, duration: args[1] });
  }
};
