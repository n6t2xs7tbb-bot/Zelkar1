const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType } = require('discord.js');
const { isAdmin, isGS } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { COLOR } = require('../../config');

module.exports = {
  name: 'setticket',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]);
    if (!channel) return message.reply({ embeds: [error('Erreur', 'Salon introuvable.')] });

    const conf = load('ticketconf');
    if (!conf[message.guild.id]) conf[message.guild.id] = {};
    conf[message.guild.id].panelChannelId = channel.id;
    save('ticketconf', conf);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('ticket_create').setLabel('🎫 Créer un ticket').setStyle(ButtonStyle.Primary),
    );
    const embed = new EmbedBuilder().setColor(COLOR.TICKET)
      .setTitle('🎫 Support — Ouvrir un ticket')
      .setDescription([
        '**Besoin d\'aide ?**',
        'Cliquez sur le bouton ci-dessous pour ouvrir un ticket privé.',
        '',
        '• Un membre du staff vous répondra rapidement.',
        '• Ne créez pas de ticket abusif.',
        '• Décrivez clairement votre problème.',
      ].join('\n'))
      .setFooter({ text: message.guild.name })
      .setTimestamp();

    await channel.send({ embeds: [embed], components: [row] });
    message.reply({ embeds: [success('Panel ticket créé', `Panel de tickets configuré dans <#${channel.id}>.`)] });
  }
};
