const { EmbedBuilder } = require('discord.js');
const { isAdmin } = require('../../utils/permissions');
const { noPerm }  = require('../../utils/embeds');
const { COLOR }   = require('../../config');

module.exports = {
  name: 'showbans',
  aliases: ['bans', 'banlist'],
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    const bans = await message.guild.bans.fetch();
    const list = [...bans.values()].slice(0, 25);

    const e = new EmbedBuilder()
      .setColor(COLOR.ERROR)
      .setTitle(`🔨 Bans actifs — ${message.guild.name}`)
      .setDescription(list.length
        ? list.map((b, i) => `**${i+1}.** \`${b.user.tag}\` (\`${b.user.id}\`) — ${b.reason || 'Aucune raison'}`).join('\n')
        : 'Aucun ban actif.')
      .setFooter({ text: `${bans.size} ban(s) total${bans.size > 25 ? ' (25 affichés)' : ''}` })
      .setTimestamp();

    message.reply({ embeds: [e] });
  }
};
