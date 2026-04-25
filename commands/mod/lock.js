const { PermissionFlagsBits } = require('discord.js');
const { isAdmin, isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');

module.exports = {
  name: 'lock',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const channel = message.mentions.channels.first() || message.channel;
    await channel.permissionOverwrites.edit(message.guild.id, { SendMessages: false });
    message.reply({ embeds: [success('Salon verrouillé', `🔒 <#${channel.id}> est verrouillé.`)] });
  }
};
