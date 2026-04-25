const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'poll',
  async execute(message, args) {
    const question = args.join(' ');
    if (!question) return message.reply({ embeds: [{ color: COLOR.ERROR, description: '❌ Fournissez une question.' }] });
    await message.delete().catch(() => {});
    const e = new EmbedBuilder()
      .setColor(COLOR.DEFAULT)
      .setTitle('📊 Sondage')
      .setDescription(`**${question}**`)
      .setFooter({ text: `Sondage par ${message.author.tag}` })
      .setTimestamp();
    const msg = await message.channel.send({ embeds: [e] });
    await msg.react('✅');
    await msg.react('❌');
    await msg.react('🤷');
  }
};
