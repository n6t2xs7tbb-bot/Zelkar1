const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'serverinfo',
  aliases: ['si', 'guildinfo'],
  async execute(message) {
    const g = message.guild;
    await g.fetch();

    const verif = { 0:'Aucune', 1:'Faible', 2:'Moyenne', 3:'Élevée', 4:'Très élevée' };

    const e = new EmbedBuilder()
      .setColor(COLOR.DEFAULT)
      .setTitle(`🏠 ${g.name}`)
      .setThumbnail(g.iconURL({ size: 512 }))
      .setImage(g.bannerURL({ size: 1024 }))
      .addFields(
        { name: '🆔 ID',               value: g.id,                                                        inline: true },
        { name: '👑 Propriétaire',      value: `<@${g.ownerId}>`,                                          inline: true },
        { name: '📅 Créé',              value: `<t:${Math.floor(g.createdTimestamp/1000)}:R>`,             inline: true },
        { name: '👥 Membres',           value: `${g.memberCount}`,                                         inline: true },
        { name: '💎 Boosts',            value: `${g.premiumSubscriptionCount} (Niveau ${g.premiumTier})`,  inline: true },
        { name: '🔒 Vérification',      value: verif[g.verificationLevel] || 'Inconnue',                  inline: true },
        { name: '💬 Salons textuels',   value: `${g.channels.cache.filter(c => c.type === 0).size}`,      inline: true },
        { name: '🔊 Salons vocaux',     value: `${g.channels.cache.filter(c => c.type === 2).size}`,      inline: true },
        { name: '🎭 Rôles',             value: `${g.roles.cache.size}`,                                    inline: true },
        { name: '😀 Emojis',            value: `${g.emojis.cache.size}`,                                   inline: true },
        { name: '🎨 Stickers',          value: `${g.stickers.cache.size}`,                                 inline: true },
        { name: '🌍 Région',            value: g.preferredLocale,                                          inline: true },
      )
      .setFooter({ text: `Demandé par ${message.author.tag}` })
      .setTimestamp();

    message.reply({ embeds: [e] });
  }
};
