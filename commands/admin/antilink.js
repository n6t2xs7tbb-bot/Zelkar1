const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

module.exports = {
  name: 'antilink',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const toggle = args[0]?.toLowerCase();
    if (!['on', 'off'].includes(toggle))
      return message.reply({ embeds: [error('Usage', '`+antilink on/off`')] });

    const cfg = load('slowmode'); // réutilise comme config générale sécurité
    if (!cfg[message.guild.id]) cfg[message.guild.id] = {};
    cfg[message.guild.id].antilink = toggle === 'on';
    save('slowmode', cfg);

    message.reply({ embeds: [success(`Anti-lien ${toggle === 'on' ? 'activé' : 'désactivé'}`,
      toggle === 'on'
        ? '🔗 Les liens seront automatiquement supprimés.'
        : '🔗 Les liens sont maintenant autorisés.'
    )] });
  }
};
