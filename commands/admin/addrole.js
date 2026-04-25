const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logRole } = require('../../utils/logger');

module.exports = {
  name: 'addrole',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    const role   = message.mentions.roles.first() || message.guild.roles.cache.get(args[1]);
    if (!target || !role) return message.reply({ embeds: [error('Erreur', 'Membre ou rôle introuvable.')] });
    await target.roles.add(role);
    message.reply({ embeds: [success('Rôle ajouté', `${role} donné à **${target.user.tag}**.`)] });
    logRole(message.guild, { action: 'ajouté', member: target.user.tag, role: role.name, by: message.author.tag });
  }
};
