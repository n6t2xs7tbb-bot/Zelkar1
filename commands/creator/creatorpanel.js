const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');
const { isCreator } = require('../../utils/permissions');
const { noPerm }    = require('../../utils/embeds');
const { COLOR }     = require('../../config');

module.exports = {
  name: 'creatorpanel',
  aliases: ['creator', 'cp'],
  description: 'Panel créateur (accès restreint)',
  async execute(message) {
    if (!isCreator(message.author.id)) return message.reply({ embeds: [noPerm()] });

    const pages = {
      bot: new EmbedBuilder().setColor(0xFF0000).setTitle('👑 CREATOR PANEL — Bot')
        .setDescription([
          '**━━━━━━━━━ GESTION BOT ━━━━━━━━━**',
          '`+botstatus <type> <texte>` — Changer le statut du bot',
          '> Types : playing, watching, listening, competing',
          '',
          '`+botname <nom>` — Renommer le bot',
          '`+botavatar <url>` — Changer l\'avatar du bot',
          '`+restart` — Redémarrer le bot',
          '`+shutdown` — Éteindre le bot',
          '',
          '**━━━━━━━━━ DÉBOGAGE ━━━━━━━━━**',
          '`+eval <code>` — Exécuter du code JavaScript',
          '`+exec <commande>` — Exécuter une commande shell',
          '`+guilds` — Liste de tous les serveurs du bot',
          '`+botinfo` — Informations détaillées sur le bot',
          '`+memory` — Utilisation mémoire du bot',
          '`+ping` — Latence du bot',
          '',
          '**━━━━━━━━━ MAINTENANCE ━━━━━━━━━**',
          '`+maintenance on/off` — Mode maintenance (ignore toutes les commandes)',
          '`+reload <commande>` — Recharger une commande',
          '`+reloadall` — Recharger toutes les commandes',
        ].join('\n')).setFooter({ text: 'Creator Panel • Accès restreint au créateur' }),

      servers: new EmbedBuilder().setColor(0xFF0000).setTitle('👑 CREATOR PANEL — Serveurs')
        .setDescription([
          '**━━━━━━━━━ GESTION SERVEURS ━━━━━━━━━**',
          '`+guilds` — Voir tous les serveurs',
          '`+leaveserver <guildId>` — Quitter un serveur',
          '`+guildinfo <guildId>` — Infos sur un serveur',
          '`+blacklistserver <guildId>` — Blacklister un serveur',
          '`+announce <message>` — Annoncer dans tous les serveurs',
          '',
          '**━━━━━━━━━ GLOBAL ━━━━━━━━━**',
          '`+globalban <userId>` — Ban global (tous les serveurs)',
          '`+globalunban <userId>` — Unban global',
          '`+dm <userId> <message>` — Envoyer un DM à n\'importe quel utilisateur',
          '',
          '**━━━━━━━━━ DONNÉES ━━━━━━━━━**',
          '`+dataexport` — Exporter toutes les données du bot',
          '`+datareset <guildId>` — Réinitialiser les données d\'un serveur',
          '`+dbreset` — Réinitialiser TOUTE la base de données',
          '> ⚠️ IRRÉVERSIBLE — à utiliser avec extrême précaution',
        ].join('\n')).setFooter({ text: 'Creator Panel • Gestion Serveurs' }),
    };

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('cr_bot').setLabel('🤖 Bot').setStyle(ButtonStyle.Danger),
      new ButtonBuilder().setCustomId('cr_servers').setLabel('🌍 Serveurs').setStyle(ButtonStyle.Danger),
    );

    const msg = await message.reply({ embeds: [pages.bot], components: [row] });
    const col = msg.createMessageComponentCollector({ componentType: ComponentType.Button, time: 120_000 });
    col.on('collect', async i => {
      if (i.user.id !== message.author.id) return i.reply({ content: 'Accès refusé.', ephemeral: true });
      await i.update({ embeds: [pages[i.customId === 'cr_bot' ? 'bot' : 'servers']] });
    });
    col.on('end', () => msg.edit({ components: [] }).catch(() => {}));
  }
};
