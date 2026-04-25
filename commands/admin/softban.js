const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');

module.exports = {
  name: 'softban',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const reason = args.slice(1).join(' ') || 'Softban';
    await target.ban({ reason, deleteMessageSeconds: 604800 });
    await message.guild.members.unban(target.id);
    message.reply({ embeds: [success('Softban', `**${target.user.tag}** a été softban (messages supprimés, peut revenir).`)] });
    logModeration(message.guild, { action: 'SOFTBAN', target: target.user.tag, by: message.author.tag, reason });
  }
};
