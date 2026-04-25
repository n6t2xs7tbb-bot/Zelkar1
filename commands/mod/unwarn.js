const { isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'unwarn',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const warnId = args[1];
    if (!warnId) return message.reply({ embeds: [error('Erreur', 'Fournissez l\'ID du warn.')] });

    const warns = load('warns');
    const list  = warns[message.guild.id]?.[target.id] || [];
    const before = list.length;
    warns[message.guild.id][target.id] = list.filter(w => w.id !== warnId);
    save('warns', warns);

    if (warns[message.guild.id][target.id].length === before)
      return message.reply({ embeds: [error('Erreur', 'ID warn introuvable.')] });

    message.reply({ embeds: [success('Warn supprimé', `Warn \`${warnId}\` supprimé pour **${target.user.tag}**.`)] });
  }
};
