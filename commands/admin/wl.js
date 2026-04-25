const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'wl',
  aliases: ['whitelist'],
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const id = message.mentions.users.first()?.id || args[0];
    if (!id) return message.reply({ embeds: [error('Erreur', 'Fournissez un @user ou ID.')] });
    const wl = load('whitelist');
    if (!wl[message.guild.id]) wl[message.guild.id] = [];
    if (!wl[message.guild.id].includes(id)) wl[message.guild.id].push(id);
    save('whitelist', wl);
    message.reply({ embeds: [success('Whitelisté', `\`${id}\` ajouté à la whitelist.`)] });
  }
};
