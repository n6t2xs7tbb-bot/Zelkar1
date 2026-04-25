const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'removemod',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const id = message.mentions.members.first()?.id || message.mentions.roles.first()?.id || args[0];
    if (!id) return message.reply({ embeds: [error('Erreur', 'Fournissez un @user, @role ou ID.')] });
    const mods = load('mods');
    if (!mods[message.guild.id]) return message.reply({ embeds: [error('Erreur', 'Cet utilisateur n\'est pas modérateur.')] });
    mods[message.guild.id] = mods[message.guild.id].filter(m => m !== id);
    save('mods', mods);
    message.reply({ embeds: [success('Modérateur retiré', `\`${id}\` retiré de la liste des modérateurs.`)] });
  }
};
