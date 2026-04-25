const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');
const { isAdmin, isMod } = require('../../utils/permissions');
const { noPerm } = require('../../utils/embeds');
const { COLOR } = require('../../config');

module.exports = {
  name: 'givpanel',
  aliases: ['giveawaypanel', 'gp'],
  description: 'Affiche le panel de gestion des giveaways',
  async execute(message) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });

    const mainEmbed = new EmbedBuilder().setColor(COLOR.GIVEAWAY).setTitle('🎉 GIVEAWAY PANEL')
      .setDescription([
        '**━━━━━━━━━ CRÉER ━━━━━━━━━**',
        '`+gcreate` — Assistant de création interactif',
        '`+gstart <durée> <gagnants> <#salon> <prix>` — Création rapide',
        '',
        '**Exemples de durée :** `1h`, `2d`, `30m`, `1w`',
        '',
        '**━━━━━━━━━ GÉRER ━━━━━━━━━**',
        '`+gend <messageId>` — Terminer un giveaway maintenant',
        '`+greroll <messageId>` — Re-tirer un gagnant',
        '`+gpause <messageId>` — Mettre en pause',
        '`+gresume <messageId>` — Reprendre',
        '`+gdelete <messageId>` — Supprimer un giveaway',
        '`+gedit <messageId> <champ> <valeur>` — Modifier',
        '',
        '**━━━━━━━━━ INFOS ━━━━━━━━━**',
        '`+glist` — Voir tous les giveaways actifs',
        '`+ginfo <messageId>` — Détails d\'un giveaway',
        '`+ghistory` — Historique des giveaways',
        '`+gstats` — Statistiques des giveaways',
        '',
        '**━━━━━━━━━ AVANCÉ ━━━━━━━━━**',
        '`+gbonus <messageId> <@user> <entrées>` — Entrées bonus',
        '`+grequire <messageId> <@role>` — Rôle requis pour participer',
        '`+gblacklist <messageId> <@user>` — Blacklister du giveaway',
      ].join('\n'))
      .setFooter({ text: 'Giveaway Panel • Utilisez les boutons pour actions rapides' })
      .setTimestamp();

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('gw_create').setLabel('🎉 Créer').setStyle(ButtonStyle.Success),
      new ButtonBuilder().setCustomId('gw_list').setLabel('📋 Liste').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('gw_stats').setLabel('📊 Stats').setStyle(ButtonStyle.Secondary),
    );

    const msg = await message.reply({ embeds: [mainEmbed], components: [row] });
    const col = msg.createMessageComponentCollector({ componentType: ComponentType.Button, time: 120_000 });

    col.on('collect', async i => {
      if (i.user.id !== message.author.id) return i.reply({ content: 'Ce panel ne vous appartient pas.', ephemeral: true });

      if (i.customId === 'gw_create') {
        await i.update({ embeds: [new EmbedBuilder().setColor(COLOR.GIVEAWAY)
          .setTitle('🎉 Créer un Giveaway')
          .setDescription('Utilisez la commande :\n```\n+gstart <durée> <nb_gagnants> <#salon> <prix>\n```\n\n**Exemples :**\n`+gstart 1h 1 #giveaways Nitro Discord`\n`+gstart 2d 3 #events PC Gaming Setup`\n\nOu utilisez `+gcreate` pour l\'assistant interactif.')], components: [row] });
      } else if (i.customId === 'gw_list') {
        const { load } = require('../../data/db');
        const giveaways = load('giveaways');
        const active = Object.entries(giveaways[message.guild.id] || {})
          .filter(([, g]) => g.status === 'active');
        const desc = active.length
          ? active.map(([id, g]) => `🎉 **${g.prize}** — ${g.winners} gagnant(s) | <t:${Math.floor(g.endsAt/1000)}:R> | [Lien](https://discord.com/channels/${message.guild.id}/${g.channelId}/${id})`).join('\n')
          : 'Aucun giveaway actif.';
        await i.update({ embeds: [new EmbedBuilder().setColor(COLOR.GIVEAWAY).setTitle('📋 Giveaways actifs').setDescription(desc)], components: [row] });
      } else if (i.customId === 'gw_stats') {
        const { load } = require('../../data/db');
        const giveaways = load('giveaways');
        const all = Object.values(giveaways[message.guild.id] || {});
        const active   = all.filter(g => g.status === 'active').length;
        const ended    = all.filter(g => g.status === 'ended').length;
        await i.update({ embeds: [new EmbedBuilder().setColor(COLOR.GIVEAWAY).setTitle('📊 Stats Giveaways')
          .addFields(
            { name: '🟢 Actifs',   value: `${active}`,       inline: true },
            { name: '🔴 Terminés', value: `${ended}`,         inline: true },
            { name: '📦 Total',    value: `${all.length}`,    inline: true },
          )], components: [row] });
      }
    });

    col.on('end', () => msg.edit({ components: [] }).catch(() => {}));
  }
};
