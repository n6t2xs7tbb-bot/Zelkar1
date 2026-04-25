const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'myinvites',
  aliases: ['invites'],
  async execute(message) {
    const invites = await message.guild.invites.fetch();
    const mine    = invites.filter(i => i.inviter?.id === message.author.id);

    const e = new EmbedBuilder().setColor(COLOR.DEFAULT).setTitle(`📨 Mes invitations — ${message.author.tag}`)
      .setDescription(mine.size
        ? mine.map(i => `\`${i.code}\` — **${i.uses}** utilisations | Expire: ${i.expiresAt ? `<t:${Math.floor(i.expiresAt/1000)}:R>` : 'Jamais'} | Salon: <#${i.channel?.id}>`).join('\n')
        : 'Vous n\'avez aucune invitation active.')
      .addFields({ name: '📊 Total utilisations', value: `${mine.reduce((acc, i) => acc + (i.uses || 0), 0)}` })
      .setTimestamp();

    message.reply({ embeds: [e] });
  }
};
