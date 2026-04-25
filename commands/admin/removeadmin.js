const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'removeadmin',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const id = message.mentions.members.first()?.id || message.mentions.roles.first()?.id || args[0];
    if (!id) return message.reply({ embeds: [error('Erreur', 'Fournissez un @user, @role ou ID.')] });
    const admins = load('admins');
    if (!admins[message.guild.id]) return message.reply({ embeds: [error('Erreur', 'Cet utilisateur n\'est pas admin.')] });
    admins[message.guild.id] = admins[message.guild.id].filter(a => a !== id);
    save('admins', admins);
    message.reply({ embeds: [success('Admin retiré', `\`${id}\` retiré de la liste des admins.`)] });
  }
};
