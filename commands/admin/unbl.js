const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'unbl',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const id = message.mentions.users.first()?.id || args[0];
    if (!id) return message.reply({ embeds: [error('Erreur', 'Fournissez un @user ou ID.')] });
    const bl = load('blacklist');
    if (!bl[message.guild.id]) return message.reply({ embeds: [error('Erreur', 'Cet utilisateur n\'est pas blacklisté.')] });
    bl[message.guild.id] = bl[message.guild.id].filter(u => u !== id);
    save('blacklist', bl);
    message.reply({ embeds: [success('Retiré de la BL', `\`${id}\` retiré de la blacklist.`)] });
  }
};
