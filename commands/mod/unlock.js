const { isMod } = require('../../utils/permissions');
const { success, noPerm } = require('../../utils/embeds');

module.exports = {
  name: 'unlock',
  async execute(message) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const channel = message.channel;
    await channel.permissionOverwrites.edit(message.guild.id, { SendMessages: null });
    message.reply({ embeds: [success('Déverrouillé', `🔓 <#${channel.id}> est déverrouillé.`)] });
  }
};
