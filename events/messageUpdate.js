const { logChat } = require('../utils/logger');

module.exports = {
  name: 'messageUpdate',
  async execute(oldMsg, newMsg) {
    if (!newMsg.guild || newMsg.author?.bot) return;
    if (oldMsg.content === newMsg.content) return;
    logChat(newMsg.guild, 'edit', {
      author:     newMsg.author?.tag,
      channelId:  newMsg.channel.id,
      oldContent: oldMsg.content,
      newContent: newMsg.content,
    });
  }
};
