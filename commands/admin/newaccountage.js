const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'newaccountage',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const days = parseInt(args[0]);
    if (isNaN(days) || days < 0)
      return message.reply({ embeds: [error('Usage', '`+newaccountage <jours>` (0 = désactivé)')] });

    const cfg = load('slowmode');
    if (!cfg[message.guild.id]) cfg[message.guild.id] = {};
    cfg[message.guild.id].minAccountAge = days;
    save('slowmode', cfg);

    message.reply({ embeds: [success('Âge minimum configuré',
      days === 0
        ? '✅ Restriction d\'âge de compte désactivée.'
        : `🔒 Les comptes de moins de **${days} jour(s)** seront automatiquement kickés à l\'arrivée.`
    )] });
  }
};
