const { isAdmin, isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');

module.exports = {
  name: 'setnick',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const nick = args.slice(1).join(' ');
    if (!nick) return message.reply({ embeds: [error('Erreur', 'Fournissez un pseudo.')] });
    await target.setNickname(nick);
    message.reply({ embeds: [success('Pseudo changé', `Pseudo de **${target.user.tag}** → **${nick}**`)] });
  }
};
