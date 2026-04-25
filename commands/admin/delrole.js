const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logRole } = require('../../utils/logger');

module.exports = {
  name: 'delrole',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    const role   = message.mentions.roles.first() || message.guild.roles.cache.get(args[1]);
    if (!target || !role) return message.reply({ embeds: [error('Erreur', 'Membre ou rôle introuvable.')] });
    await target.roles.remove(role);
    message.reply({ embeds: [success('Rôle retiré', `${role} retiré de **${target.user.tag}**.`)] });
    logRole(message.guild, { action: 'retiré', member: target.user.tag, role: role.name, by: message.author.tag });
  }
};
