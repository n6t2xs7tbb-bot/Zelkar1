const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');
const { isGS }   = require('../../utils/permissions');
const { noPerm } = require('../../utils/embeds');
const { load }   = require('../../data/db');
const { COLOR }  = require('../../config');

module.exports = {
  name: 'gspanel',
  description: 'Affiche le panel de gestion du support (tickets)',
  async execute(message) {
    if (!isGS(message.member)) return message.reply({ embeds: [noPerm()] });

    const pages = {
      cmds: new EmbedBuilder().setColor(COLOR.TICKET).setTitle('🎫 GS PANEL — Commandes tickets')
        .setDescription([
          '**━━━━━━━━━ CONFIGURATION ━━━━━━━━━**',
          '`+setticket <#salon>` — Définir le salon d\'ouverture des tickets',
          '`+setgs <@user/role>` — Ajouter un gestionnaire de support',
          '`+showgs` — Voir les gestionnaires de support',
          '`+ticketcategory <categoryId>` — Catégorie des tickets',
          '`+ticketsupport <@role>` — Rôle support (accès aux tickets)',
          '`+ticketmessage <texte>` — Message de bienvenue du ticket',
          '`+ticketlogs <#salon>` — Salon de logs des tickets',
          '',
          '**━━━━━━━━━ GESTION TICKETS ━━━━━━━━━**',
          '`+closeticket [raison]` — Fermer un ticket',
          '`+adduser <@user>` — Ajouter un user au ticket',
          '`+removeuser <@user>` — Retirer un user du ticket',
          '`+renameticket <nom>` — Renommer le ticket',
          '`+ticketstats` — Statistiques des tickets',
          '`+ticketlist` — Liste des tickets ouverts',
          '`+transcript [#ticket]` — Générer un transcript',
          '`+claimticket` — Prendre en charge un ticket',
          '`+unclaimticket` — Libérer un ticket',
          '',
          '**━━━━━━━━━ INFOS ━━━━━━━━━**',
          '`+showgs` — Voir les membres du support',
          '`+ticketstats` — Voir les statistiques',
        ].join('\n')).setFooter({ text: 'GS Panel • Gestion Support' }),

      stats: new EmbedBuilder().setColor(COLOR.TICKET).setTitle('📊 GS PANEL — Statistiques')
        .setDescription('Chargement des statistiques...'),
    };

    // Stats dynamiques
    const tickets = load('tickets');
    const all     = Object.values(tickets[message.guild.id] || {});
    const open    = all.filter(t => t.status === 'open').length;
    const closed  = all.filter(t => t.status === 'closed').length;
    pages.stats   = new EmbedBuilder().setColor(COLOR.TICKET).setTitle('📊 GS PANEL — Statistiques')
      .addFields(
        { name: '🟢 Tickets ouverts',  value: `${open}`,        inline: true },
        { name: '🔴 Tickets fermés',   value: `${closed}`,       inline: true },
        { name: '📦 Total',            value: `${all.length}`,   inline: true },
      ).setTimestamp();

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('gs_cmds').setLabel('📋 Commandes').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('gs_stats').setLabel('📊 Stats').setStyle(ButtonStyle.Secondary),
    );

    const msg = await message.reply({ embeds: [pages.cmds], components: [row] });
    const col = msg.createMessageComponentCollector({ componentType: ComponentType.Button, time: 120_000 });
    col.on('collect', async i => {
      if (i.user.id !== message.author.id) return i.reply({ content: 'Ce panel ne vous appartient pas.', ephemeral: true });
      await i.update({ embeds: [pages[i.customId === 'gs_cmds' ? 'cmds' : 'stats']] });
    });
    col.on('end', () => msg.edit({ components: [] }).catch(() => {}));
  }
};
