const { EmbedBuilder } = require('discord.js');
const { isCreator } = require('../../utils/permissions');
const { noPerm }    = require('../../utils/embeds');
const { COLOR }     = require('../../config');

module.exports = {
  name: 'guilds',
  async execute(message, args, client) {
    if (!isCreator(message.author.id)) return message.reply({ embeds: [noPerm()] });
    const list = client.guilds.cache.map(g => `**${g.name}** (\`${g.id}\`) — ${g.memberCount} membres`);
    const e    = new EmbedBuilder().setColor(COLOR.CREATOR)
      .setTitle(`🌍 Serveurs — ${client.guilds.cache.size} total`)
      .setDescription(list.slice(0, 25).join('\n') || 'Aucun.')
      .setTimestamp();
    message.reply({ embeds: [e] });
  }
};
