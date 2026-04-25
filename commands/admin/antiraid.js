const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'antiraid',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const toggle = args[0]?.toLowerCase();
    if (!['on', 'off'].includes(toggle))
      return message.reply({ embeds: [error('Usage', '`+antiraid on/off`')] });

    const cfg = load('slowmode');
    if (!cfg[message.guild.id]) cfg[message.guild.id] = {};
    cfg[message.guild.id].antiraid = toggle === 'on';
    save('slowmode', cfg);

    message.reply({ embeds: [success(`Anti-raid ${toggle === 'on' ? 'activé' : 'désactivé'}`,
      toggle === 'on'
        ? '🛡️ Protection anti-raid activée. Les comptes récents seront rejetés.'
        : '✅ Anti-raid désactivé.'
    )] });
  }
};
