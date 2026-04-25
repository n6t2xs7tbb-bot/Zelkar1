const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'avatar',
  aliases: ['av', 'pfp'],
  async execute(message, args) {
    const user = message.mentions.users.first()
      || await message.client.users.fetch(args[0]).catch(() => null)
      || message.author;

    const e = new EmbedBuilder()
      .setColor(COLOR.DEFAULT)
      .setTitle(`🖼️ Avatar — ${user.tag}`)
      .setImage(user.displayAvatarURL({ size: 1024, forceStatic: false }))
      .addFields(
        { name: '🔗 PNG',  value: `[Lien](${user.displayAvatarURL({ size: 1024, extension: 'png' })})`,  inline: true },
        { name: '🔗 WebP', value: `[Lien](${user.displayAvatarURL({ size: 1024, extension: 'webp' })})`, inline: true },
        { name: '🔗 GIF',  value: user.avatar?.startsWith('a_')
          ? `[Lien](${user.displayAvatarURL({ size: 1024, extension: 'gif' })})` : 'Pas animé', inline: true },
      );
    message.reply({ embeds: [e] });
  }
};
