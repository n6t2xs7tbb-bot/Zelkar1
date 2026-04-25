const { load, save } = require('../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../config');

module.exports = {
  name: 'interactionCreate',
  async execute(interaction) {
    if (!interaction.isButton()) return;

    // ── Bouton giveaway ──────────────────────────────────────────────────────
    if (interaction.customId === 'giveaway_enter') {
      const giveaways = load('giveaways');
      const gw = giveaways[interaction.guild.id]?.[interaction.message.id];
      if (!gw) return interaction.reply({ content: '❌ Giveaway introuvable.', ephemeral: true });
      if (gw.status !== 'active') return interaction.reply({ content: '❌ Ce giveaway est terminé.', ephemeral: true });

      const uid = interaction.user.id;
      if (gw.participants.includes(uid)) {
        // Toggle: retirer si déjà présent
        gw.participants = gw.participants.filter(p => p !== uid);
        save('giveaways', giveaways);
        return interaction.reply({ content: '🚪 Vous vous êtes retiré du giveaway.', ephemeral: true });
      }

      gw.participants.push(uid);
      save('giveaways', giveaways);

      // Mettre à jour l'embed avec le nombre de participants
      try {
        const embed = interaction.message.embeds[0];
        const updated = EmbedBuilder.from(embed)
          .setFooter({ text: `${gw.winners} gagnant(s) • ${gw.participants.length} participant(s) • Se termine` });
        await interaction.message.edit({ embeds: [updated] });
      } catch {}

      return interaction.reply({ content: `🎉 Vous participez au giveaway **${gw.prize}** ! Bonne chance !`, ephemeral: true });
    }

    // ── Bouton ticket ────────────────────────────────────────────────────────
    if (interaction.customId === 'ticket_create') {
      const { PermissionFlagsBits, ChannelType } = require('discord.js');
      const ticketconf = load('ticketconf');
      const conf       = ticketconf[interaction.guild.id];

      const tickets = load('tickets');
      if (!tickets[interaction.guild.id]) tickets[interaction.guild.id] = {};

      // Vérifier si déjà un ticket ouvert
      const existing = Object.entries(tickets[interaction.guild.id])
        .find(([, t]) => t.userId === interaction.user.id && t.status === 'open');
      if (existing) return interaction.reply({ content: `❌ Vous avez déjà un ticket ouvert : <#${existing[0]}>`, ephemeral: true });

      const ticketNumber = Object.keys(tickets[interaction.guild.id]).length + 1;
      const overwrites = [
        { id: interaction.guild.id, deny: [PermissionFlagsBits.ViewChannel] },
        { id: interaction.user.id,  allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] },
        { id: interaction.guild.members.me.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
      ];

      // Ajouter les supports
      if (conf?.supportRole) {
        overwrites.push({ id: conf.supportRole, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] });
      }

      const ticketChannel = await interaction.guild.channels.create({
        name: `ticket-${ticketNumber.toString().padStart(4, '0')}`,
        type: ChannelType.GuildText,
        parent: conf?.categoryId || null,
        permissionOverwrites: overwrites,
        topic: `Ticket de ${interaction.user.tag}`,
      });

      tickets[interaction.guild.id][ticketChannel.id] = {
        userId: interaction.user.id,
        userTag: interaction.user.tag,
        channelId: ticketChannel.id,
        number: ticketNumber,
        status: 'open',
        createdAt: new Date().toISOString(),
      };
      save('tickets', tickets);

      // Message dans le ticket
      const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
      const closeRow = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('ticket_close').setLabel('🔒 Fermer le ticket').setStyle(ButtonStyle.Danger),
        new ButtonBuilder().setCustomId('ticket_claim').setLabel('👋 Prendre en charge').setStyle(ButtonStyle.Primary),
      );
      const welcomeEmbed = new EmbedBuilder().setColor(COLOR.TICKET)
        .setTitle(`🎫 Ticket #${ticketNumber.toString().padStart(4, '0')}`)
        .setDescription([
          `Bienvenue ${interaction.user} !`,
          'Un membre du support va vous répondre sous peu.',
          '',
          conf?.message || 'Décrivez votre problème et nous vous aiderons.',
          '',
          '> Cliquez sur **🔒 Fermer le ticket** quand votre problème est résolu.',
        ].join('\n'))
        .setTimestamp();

      await ticketChannel.send({ content: `${interaction.user}`, embeds: [welcomeEmbed], components: [closeRow] });

      // Log
      const logs = load('logs');
      const logChId = logs[interaction.guild.id]?.['ticket-logs'];
      if (logChId) {
        const logCh = await interaction.guild.channels.fetch(logChId).catch(() => null);
        if (logCh) logCh.send({ embeds: [new EmbedBuilder().setColor(COLOR.TICKET)
          .setTitle('🎫 Ticket ouvert').addFields(
            { name: 'Utilisateur', value: `${interaction.user} (${interaction.user.id})`, inline: true },
            { name: 'Salon', value: `<#${ticketChannel.id}>`, inline: true },
          ).setTimestamp()] });
      }

      return interaction.reply({ content: `✅ Votre ticket a été créé : <#${ticketChannel.id}>`, ephemeral: true });
    }

    // ── Fermer ticket ────────────────────────────────────────────────────────
    if (interaction.customId === 'ticket_close') {
      const tickets = load('tickets');
      const ticket  = tickets[interaction.guild.id]?.[interaction.channel.id];
      if (!ticket) return interaction.reply({ content: '❌ Ce salon n\'est pas un ticket.', ephemeral: true });

      ticket.status     = 'closed';
      ticket.closedBy   = interaction.user.id;
      ticket.closedAt   = new Date().toISOString();
      save('tickets', tickets);

      await interaction.reply({ embeds: [new EmbedBuilder().setColor(0xED4245).setTitle('🔒 Ticket fermé')
        .setDescription(`Ticket fermé par ${interaction.user}. Ce salon sera supprimé dans 10 secondes.`)] });

      setTimeout(() => interaction.channel.delete().catch(() => {}), 10000);
    }

    // ── Claim ticket ─────────────────────────────────────────────────────────
    if (interaction.customId === 'ticket_claim') {
      const tickets = load('tickets');
      const ticket  = tickets[interaction.guild.id]?.[interaction.channel.id];
      if (!ticket) return;
      ticket.claimedBy = interaction.user.id;
      save('tickets', tickets);
      await interaction.reply({ embeds: [new EmbedBuilder().setColor(COLOR.SUCCESS)
        .setDescription(`✅ ${interaction.user} a pris ce ticket en charge.`)] });
    }
  }
};
