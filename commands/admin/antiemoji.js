const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'antiemoji',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const nb = parseInt(args[0]);
    if (isNaN(nb) || nb < 0)
      return message.reply({ embeds: [error('Usage', '`+antiemoji <nombre>` (0 = désactivé)')] });

    const cfg = load('slowmode');
    if (!cfg[message.guild.id]) cfg[message.guild.id] = {};
    cfg[message.guild.id].antiemoji = nb;
    save('slowmode', cfg);

    message.reply({ embeds: [success('Anti-emoji configuré',
      nb === 0
        ? '✅ Filtre emoji désactivé.'
        : `😀 Max **${nb}** émoji(s) par message autorisés.`
    )] });
  }
};
