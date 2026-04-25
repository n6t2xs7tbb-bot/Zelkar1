const { isAdmin } = require('../../utils/permissions');
const { success, error, info, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

// ── BLACKLIST ─────────────────────────────────────────────────────────────────
module.exports = {
  name: 'bl',
  aliases: ['blacklist'],
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const id = message.mentions.users.first()?.id || args[0];
    if (!id) return message.reply({ embeds: [error('Erreur', 'Fournissez un @user ou ID.')] });
    const reason = args.slice(1).join(' ') || 'Aucune raison';
    const bl = load('blacklist');
    if (!bl[message.guild.id]) bl[message.guild.id] = [];
    if (!bl[message.guild.id].includes(id)) bl[message.guild.id].push(id);
    save('blacklist', bl);
    message.reply({ embeds: [success('Blacklisté', `\`${id}\` ajouté à la blacklist.\nRaison : ${reason}`)] });
  }
};
