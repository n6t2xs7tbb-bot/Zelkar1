const { isAdmin } = require('../../utils/permissions');
const { isCreator } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'setadmin',
  async execute(message, args) {
    if (!isCreator(message.author.id) && !message.member.permissions.has('Administrator'))
      return message.reply({ embeds: [noPerm()] });
    const id = message.mentions.members.first()?.id || message.mentions.roles.first()?.id || args[0];
    if (!id) return message.reply({ embeds: [error('Erreur', 'Fournissez un @user, @role ou ID.')] });
    const admins = load('admins');
    if (!admins[message.guild.id]) admins[message.guild.id] = [];
    if (!admins[message.guild.id].includes(id)) admins[message.guild.id].push(id);
    save('admins', admins);
    message.reply({ embeds: [success('Admin ajouté', `\`${id}\` ajouté à la liste des admins.`)] });
  }
};
