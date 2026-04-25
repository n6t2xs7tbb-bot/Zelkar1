const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');

module.exports = {
  name: 'massban',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    if (!args.length) return message.reply({ embeds: [error('Erreur', 'Fournissez des IDs.')] });
    const ids = args;
    let banned = 0, failed = 0;
    for (const id of ids) {
      try {
        await message.guild.members.ban(id, { reason: `Massban par ${message.author.tag}`, deleteMessageSeconds: 86400 });
        banned++;
      } catch { failed++; }
    }
    message.reply({ embeds: [success('Massban', `✅ **${banned}** bannis | ❌ **${failed}** échecs`)] });
    logModeration(message.guild, { action: 'MASSBAN', target: ids.join(', '), by: message.author.tag, reason: 'Massban' });
  }
};
