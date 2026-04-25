const { isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');

module.exports = {
  name: 'slowmode',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const seconds = parseInt(args[0]);
    if (isNaN(seconds) || seconds < 0 || seconds > 21600)
      return message.reply({ embeds: [error('Erreur', 'Valeur entre 0 et 21600.')] });
    const channel = message.mentions.channels.first() || message.channel;
    await channel.setRateLimitPerUser(seconds);
    message.reply({ embeds: [success('Slowmode', seconds === 0 ? `Slowmode désactivé sur <#${channel.id}>` : `Slowmode de **${seconds}s** sur <#${channel.id}>`)] });
  }
};
