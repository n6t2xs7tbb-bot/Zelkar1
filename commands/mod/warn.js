const { isMod } = require('../../utils/permissions');
const { success, error, info, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { logModeration } = require('../../utils/logger');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'warn',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const reason = args.slice(1).join(' ');
    if (!reason) return message.reply({ embeds: [error('Erreur', 'Fournissez une raison.')] });

    const warns = load('warns');
    if (!warns[message.guild.id]) warns[message.guild.id] = {};
    if (!warns[message.guild.id][target.id]) warns[message.guild.id][target.id] = [];
    const warnId = Date.now().toString(36);
    warns[message.guild.id][target.id].push({ id: warnId, reason, by: message.author.tag, at: new Date().toISOString() });
    save('warns', warns);

    const count = warns[message.guild.id][target.id].length;
    message.reply({ embeds: [success('Warn', `**${target.user.tag}** averti — **${count} warn(s)** au total.\nRaison : ${reason}\nID warn : \`${warnId}\``)] });
    logModeration(message.guild, { action: 'WARN', target: target.user.tag, by: message.author.tag, reason });

    // DM
    target.send({ embeds: [info(`Avertissement — ${message.guild.name}`, `Tu as reçu un avertissement.\nRaison : **${reason}**\nNombre de warns : **${count}**`)] }).catch(() => {});
  }
};
