const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'antiinvite',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const toggle = args[0]?.toLowerCase();
    if (!['on', 'off'].includes(toggle))
      return message.reply({ embeds: [error('Usage', '`+antiinvite on/off`')] });

    const cfg = load('slowmode');
    if (!cfg[message.guild.id]) cfg[message.guild.id] = {};
    cfg[message.guild.id].antiinvite = toggle === 'on';
    save('slowmode', cfg);

    message.reply({ embeds: [success(`Anti-invitation ${toggle === 'on' ? 'activé' : 'désactivé'}`,
      toggle === 'on'
        ? '🔗 Les liens d\'invitation Discord seront supprimés.'
        : '✅ Anti-invitation désactivé.'
    )] });
  }
};
