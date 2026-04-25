const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'antispam',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const toggle = args[0]?.toLowerCase();
    if (!['on', 'off', 'config'].includes(toggle))
      return message.reply({ embeds: [error('Usage', '`+antispam on/off` ou `+antispam config <msgs> <secondes>`')] });

    const cfg = load('slowmode');
    if (!cfg[message.guild.id]) cfg[message.guild.id] = {};

    if (toggle === 'config') {
      const msgs = parseInt(args[1]);
      const secs = parseInt(args[2]);
      if (isNaN(msgs) || isNaN(secs))
        return message.reply({ embeds: [error('Usage', '`+antispam config <msgs> <secondes>` Ex: `+antispam config 5 3`')] });
      cfg[message.guild.id].antispamMsgs = msgs;
      cfg[message.guild.id].antispamSecs = secs;
      save('slowmode', cfg);
      return message.reply({ embeds: [success('Anti-spam configuré', `Seuil : **${msgs}** messages en **${secs}** secondes.`)] });
    }

    cfg[message.guild.id].antispam = toggle === 'on';
    save('slowmode', cfg);
    message.reply({ embeds: [success(`Anti-spam ${toggle === 'on' ? 'activé' : 'désactivé'}`,
      toggle === 'on' ? '🔇 Le spam sera automatiquement sanctionné.' : '✅ Anti-spam désactivé.'
    )] });
  }
};
