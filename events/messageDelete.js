const { logChat } = require('../utils/logger');

module.exports = {
  name: 'messageDelete',
  async execute(message) {
    if (!message.guild || message.author?.bot) return;
    logChat(message.guild, 'delete', {
      author:    message.author?.tag || 'Inconnu',
      authorId:  message.author?.id || 'Inconnu',
      channelId: message.channel.id,
      content:   message.content,
    });
  }
};
