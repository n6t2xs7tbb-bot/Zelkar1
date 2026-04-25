const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'antimentions',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const nb = parseInt(args[0]);
    if (isNaN(nb) || nb < 0)
      return message.reply({ embeds: [error('Usage', '`+antimentions <nombre>` (0 = désactivé)')] });

    const cfg = load('slowmode');
    if (!cfg[message.guild.id]) cfg[message.guild.id] = {};
    cfg[message.guild.id].antimentions = nb;
    save('slowmode', cfg);

    message.reply({ embeds: [success('Anti-mentions configuré',
      nb === 0
        ? '✅ Limite de mentions désactivée.'
        : `🔔 Limite fixée à **${nb}** mentions par message.`
    )] });
  }
};
