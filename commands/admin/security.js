const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');
const { isAdmin } = require('../../utils/permissions');
const { noPerm }  = require('../../utils/embeds');
const { COLOR }   = require('../../config');

module.exports = {
  name: 'security',
  aliases: ['secpanel', 'sec'],
  description: 'Affiche le panel de sécurité (admin uniquement)',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    const pages = {
      antiraid: new EmbedBuilder().setColor(0xFF0000).setTitle('🛡️ SECURITY PANEL — Anti-Raid')
        .setDescription([
          '**━━━━━━━━━ PROTECTION RAID ━━━━━━━━━**',
          '`+antiraid on/off` — Active/désactive le mode anti-raid',
          '> Bloque les nouveaux comptes, supprime les invitations, restreint les permissions',
          '',
          '`+raidmode` — Active le mode raid d\'urgence',
          '> Kick tous les membres ayant rejoint dans les dernières 10 minutes',
          '',
          '`+lockdown` — Verrouille TOUS les salons textuels',
          '`+unlockdown` — Déverrouille tous les salons',
          '',
          '`+antijoin on/off` — Empêche tout nouveau membre de rejoindre',
          '`+newaccountage <jours>` — Rejeter les comptes trop récents (ex: +newaccountage 7)',
          '',
          '**━━━━━━━━━ PROTECTION SPAM ━━━━━━━━━**',
          '`+antispam on/off` — Filtre anti-spam automatique',
          '> Mute automatiquement si X messages en Y secondes',
          '',
          '`+antispam config <msgs> <secondes>` — Configurer le seuil de spam',
          '`+antimentions <nombre>` — Limite les mass-mentions (0 = désactivé)',
          '`+antiemoji <nombre>` — Limite les émojis par message',
          '`+anticaps <pourcentage>` — Filtre les messages en MAJUSCULES (ex: 80%)',
          '',
          '**━━━━━━━━━ PROTECTION INVITATIONS ━━━━━━━━━**',
          '`+antiinvite on/off` — Supprime les liens d\'invitation Discord',
          '`+antilink on/off` — Supprime TOUS les liens (URLs)',
          '`+whitelist-link <url>` — Autoriser un domaine spécifique',
          '`+showwhitelistlink` — Voir les domaines autorisés',
        ].join('\n')).setFooter({ text: 'Security Panel • Anti-Raid & Spam' }),

      filters: new EmbedBuilder().setColor(0xFF0000).setTitle('🛡️ SECURITY PANEL — Filtres')
        .setDescription([
          '**━━━━━━━━━ FILTRES CONTENU ━━━━━━━━━**',
          '`+antiinsult on/off` — Filtre les insultes (liste noire de mots)',
          '`+addword <mot>` — Ajouter un mot banni',
          '`+removeword <mot>` — Retirer un mot banni',
          '`+showbannedwords` — Voir les mots bannis',
          '`+wordaction <warn/mute/kick/ban>` — Action si mot banni détecté',
          '',
          '`+antinsfw on/off` — Filtre les images NSFW (scan automatique)',
          '`+antimassmention on/off` — Bloque les mass-mentions',
          '',
          '**━━━━━━━━━ VÉRIFICATION ━━━━━━━━━**',
          '`+verification on/off` — Système de vérification à l\'arrivée',
          '`+setverif <#salon>` — Salon de vérification',
          '`+setverifmsg <message>` — Message de vérification',
          '`+setverifiedrole <@role>` — Rôle après vérification',
          '',
          '**━━━━━━━━━ LOGS SÉCURITÉ ━━━━━━━━━**',
          '`+auditlog` — Voir les 10 dernières actions du serveur',
          '`+ipban <@user/id>` — Ban avec note anti-VPN/Proxy',
          '`+massunban` — Lever tous les bans (urgence)',
          '`+showbans` — Afficher tous les bans actifs',
        ].join('\n')).setFooter({ text: 'Security Panel • Filtres & Vérification' }),

      backup: new EmbedBuilder().setColor(0xFF0000).setTitle('🛡️ SECURITY PANEL — Backup')
        .setDescription([
          '**━━━━━━━━━ SAUVEGARDES ━━━━━━━━━**',
          '`+createbackup` — Créer une sauvegarde complète du serveur',
          '> Sauvegarde : salons, catégories, rôles, permissions, paramètres',
          '',
          '`+backupload <backupId>` — Restaurer une sauvegarde',
          '> ⚠️ ATTENTION : écrase la configuration actuelle',
          '',
          '`+backuplist` — Voir toutes les sauvegardes disponibles',
          '`+backupinfo <backupId>` — Détails d\'une sauvegarde',
          '`+deletebackup <backupId>` — Supprimer une sauvegarde',
          '',
          '**━━━━━━━━━ STATUT SÉCURITÉ ━━━━━━━━━**',
          '`+securitystatus` — Voir l\'état de tous les modules de sécurité',
          '`+securityreset` — Réinitialiser tous les paramètres de sécurité',
          '',
          '> 💡 **Conseil** : Créez une backup avant toute modification importante.',
          '> 💡 Les backups sont stockées localement et identifiées par ID.',
        ].join('\n')).setFooter({ text: 'Security Panel • Backup & Restauration' }),
    };

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('sec_antiraid').setLabel('🚨 Anti-Raid').setStyle(ButtonStyle.Danger),
      new ButtonBuilder().setCustomId('sec_filters').setLabel('🔍 Filtres').setStyle(ButtonStyle.Danger),
      new ButtonBuilder().setCustomId('sec_backup').setLabel('💾 Backup').setStyle(ButtonStyle.Secondary),
    );

    const msg = await message.reply({ embeds: [pages.antiraid], components: [row] });
    const col = msg.createMessageComponentCollector({ componentType: ComponentType.Button, time: 120_000 });

    col.on('collect', async i => {
      if (i.user.id !== message.author.id) return i.reply({ content: 'Ce panel ne vous appartient pas.', ephemeral: true });
      const map = { sec_antiraid: 'antiraid', sec_filters: 'filters', sec_backup: 'backup' };
      await i.update({ embeds: [pages[map[i.customId]]] });
    });
    col.on('end', () => msg.edit({ components: [] }).catch(() => {}));
  }
};
