const { PermissionFlagsBits, ChannelType } = require('discord.js');
const { isAdmin } = require('../../utils/permissions');
const { success, noPerm } = require('../../utils/embeds');
const { logSettings } = require('../../utils/logger');

module.exports = {
  name: 'lockdown',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    await message.reply({ embeds: [{ color: 0xFF0000, description: '🔒 Verrouillage de tous les salons...' }] });

    const textChannels = message.guild.channels.cache.filter(c => c.type === ChannelType.GuildText);
    let done = 0;
    for (const [, ch] of textChannels) {
      try {
        await ch.permissionOverwrites.edit(message.guild.id, { SendMessages: false });
        done++;
      } catch {}
    }

    message.reply({ embeds: [success('🔒 Lockdown', `**${done}** salons verrouillés. Utilisez \`+unlockdown\` pour rétablir.`)] });
    logSettings(message.guild, 'LOCKDOWN', { by: message.author.tag, detail: `${done} salons verrouillés` });
  }
};
