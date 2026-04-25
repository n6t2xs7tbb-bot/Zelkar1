const { isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');

module.exports = {
  name: 'unmute',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    await target.timeout(null);
    message.reply({ embeds: [success('Unmute', `**${target.user.tag}** a été unmute.`)] });
    logModeration(message.guild, { action: 'UNMUTE', target: target.user.tag, by: message.author.tag });
  }
};
