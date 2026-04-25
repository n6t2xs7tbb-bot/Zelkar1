const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');

module.exports = {
  name: 'unban',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const id = args[0];
    if (!id) return message.reply({ embeds: [error('Erreur', 'Fournissez un ID.')] });
    const reason = args.slice(1).join(' ') || 'Aucune raison';
    const ban = await message.guild.bans.fetch(id).catch(() => null);
    if (!ban) return message.reply({ embeds: [error('Erreur', 'Utilisateur non banni.')] });
    await message.guild.members.unban(id, reason);
    message.reply({ embeds: [success('Débanni', `**${ban.user.tag}** a été débanni.`)] });
    logModeration(message.guild, { action: 'UNBAN', target: ban.user.tag, by: message.author.tag, reason });
  }
};
