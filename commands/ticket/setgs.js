const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'setgs',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const id = message.mentions.members.first()?.id || message.mentions.roles.first()?.id || args[0];
    if (!id) return message.reply({ embeds: [error('Erreur', 'Fournissez un @user, @role ou ID.')] });
    const gs = load('gspanel');
    if (!gs[message.guild.id]) gs[message.guild.id] = { roles: [] };
    if (!gs[message.guild.id].roles) gs[message.guild.id].roles = [];
    if (!gs[message.guild.id].roles.includes(id)) gs[message.guild.id].roles.push(id);
    save('gspanel', gs);
    message.reply({ embeds: [success('Support ajouté', `\`${id}\` ajouté à l'équipe support.`)] });
  }
};
