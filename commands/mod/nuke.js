const { isAdmin } = require('../../utils/permissions');
const { success, noPerm } = require('../../utils/embeds');

module.exports = {
  name: 'nuke',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const ch = message.channel;
    const newCh = await ch.clone({ reason: `Nuke par ${message.author.tag}` });
    await ch.delete();
    newCh.send({ embeds: [success('💥 Nuke', 'Ce salon a été recréé. Tous les messages ont été supprimés.')] });
  }
};
