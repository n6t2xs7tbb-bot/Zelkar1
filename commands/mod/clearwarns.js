const { isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'clearwarns',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const warns = load('warns');
    if (warns[message.guild.id]) warns[message.guild.id][target.id] = [];
    save('warns', warns);
    message.reply({ embeds: [success('Warns effacés', `Tous les warns de **${target.user.tag}** ont été supprimés.`)] });
  }
};
