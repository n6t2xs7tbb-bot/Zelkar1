const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'anticaps',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const pct = parseInt(args[0]);
    if (isNaN(pct) || pct < 0 || pct > 100)
      return message.reply({ embeds: [error('Usage', '`+anticaps <pourcentage>` (0 = désactivé, ex: 80)')] });

    const cfg = load('slowmode');
    if (!cfg[message.guild.id]) cfg[message.guild.id] = {};
    cfg[message.guild.id].anticaps = pct;
    save('slowmode', cfg);

    message.reply({ embeds: [success('Anti-caps configuré',
      pct === 0
        ? '✅ Filtre caps désactivé.'
        : `🔤 Les messages avec plus de **${pct}%** de majuscules seront supprimés.`
    )] });
  }
};
