const { isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');
const ms = require('ms');

module.exports = {
  name: 'tempmute',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const duration = ms(args[1]);
    if (!duration) return message.reply({ embeds: [error('Erreur', 'Durée invalide. Ex: 10m, 1h, 2d')] });
    const maxTimeout = 28 * 24 * 60 * 60 * 1000;
    if (duration > maxTimeout) return message.reply({ embeds: [error('Erreur', 'Durée max : 28 jours.')] });
    const reason = args.slice(2).join(' ') || 'Aucune raison';
    await target.timeout(duration, reason);
    message.reply({ embeds: [success('Mute temporaire', `**${target.user.tag}** mute pour **${args[1]}**.\nRaison : ${reason}`)] });
    logModeration(message.guild, { action: 'TEMPMUTE', target: target.user.tag, by: message.author.tag, reason, duration: args[1] });
  }
};
