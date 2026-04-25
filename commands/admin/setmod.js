const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'setmod',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const id = message.mentions.members.first()?.id || message.mentions.roles.first()?.id || args[0];
    if (!id) return message.reply({ embeds: [error('Erreur', 'Fournissez un @user, @role ou ID.')] });
    const mods = load('mods');
    if (!mods[message.guild.id]) mods[message.guild.id] = [];
    if (!mods[message.guild.id].includes(id)) mods[message.guild.id].push(id);
    save('mods', mods);
    message.reply({ embeds: [success('Modérateur ajouté', `\`${id}\` ajouté à la liste des modérateurs.`)] });
  }
};
