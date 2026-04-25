const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');
const { isAdmin } = require('../../utils/permissions');
const { noPerm }  = require('../../utils/embeds');
const { COLOR }   = require('../../config');

module.exports = {
  name: 'adminpanel',
  aliases: ['ap'],
  description: 'Affiche le panel de commandes admin',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    const pages = {
      moderation: new EmbedBuilder().setColor(COLOR.ADMIN).setTitle('🔨 ADMIN PANEL — Modération')
        .setDescription([
          '**━━━━━━━━━ BANS & KICKS ━━━━━━━━━**',
          '`+ban <@user/id> [raison]` — Bannir un membre',
          '`+unban <id> [raison]` — Débannir un utilisateur',
          '`+softban <@user/id> [raison]` — Ban puis unban (purge messages)',
          '`+massban <id1> <id2>...` — Bannir plusieurs membres',
          '`+kick <@user/id> [raison]` — Expulser un membre',
          '`+tempban <@user/id> <durée> [raison]` — Ban temporaire',
          '',
          '**━━━━━━━━━ MUTES ━━━━━━━━━**',
          '`+mute <@user/id> [raison]` — Mute permanent',
          '`+tempmute <@user/id> <durée> [raison]` — Mute temporaire',
          '`+unmute <@user/id>` — Unmute un membre',
          '`+vmute <@user/id>` — Mute vocal',
          '`+vunmute <@user/id>` — Unmute vocal',
          '`+deafen <@user/id>` — Rendre sourd',
          '`+undeafen <@user/id>` — Enlever sourd',
          '',
          '**━━━━━━━━━ WARNS ━━━━━━━━━**',
          '`+warn <@user/id> <raison>` — Avertir un membre',
          '`+unwarn <@user/id> <#id_warn>` — Supprimer un warn',
          '`+clearwarns <@user/id>` — Supprimer tous les warns',
          '`+warns <@user/id>` — Voir les warns',
        ].join('\n')).setFooter({ text: 'Admin Panel • Modération' }),

      channels: new EmbedBuilder().setColor(COLOR.ADMIN).setTitle('📺 ADMIN PANEL — Salons & Serveur')
        .setDescription([
          '**━━━━━━━━━ SALONS ━━━━━━━━━**',
          '`+lock <#salon>` — Verrouiller un salon',
          '`+unlock <#salon>` — Déverrouiller un salon',
          '`+lockdown` — Verrouiller tous les salons',
          '`+unlockdown` — Déverrouiller tous les salons',
          '`+slowmode <#salon> <secondes>` — Définir le mode lent',
          '`+purge <nombre> [user]` — Supprimer des messages',
          '`+nuke` — Recréer le salon (purge totale)',
          '`+move <@user> <#vocal>` — Déplacer en vocal',
          '`+disconnect <@user>` — Déconnecter du vocal',
          '',
          '**━━━━━━━━━ SERVEUR ━━━━━━━━━**',
          '`+setnick <@user> <pseudo>` — Changer le pseudo',
          '`+resetnick <@user>` — Réinitialiser le pseudo',
          '`+addrole <@user> <@role>` — Donner un rôle',
          '`+delrole <@user> <@role>` — Retirer un rôle',
          '`+createrole <nom> [couleur]` — Créer un rôle',
          '`+deleterole <@role>` — Supprimer un rôle',
          '`+rolecolor <@role> <#hex>` — Changer couleur rôle',
          '`+rolename <@role> <nom>` — Renommer un rôle',
          '`+rolemass <@role>` — Donner un rôle à tous',
          '`+roleremovemass <@role>` — Retirer rôle à tous',
        ].join('\n')).setFooter({ text: 'Admin Panel • Salons & Serveur' }),

      security: new EmbedBuilder().setColor(COLOR.ADMIN).setTitle('🛡️ ADMIN PANEL — Sécurité')
        .setDescription([
          '**━━━━━━━━━ LISTES ━━━━━━━━━**',
          '`+bl <@user/id> [raison]` — Blacklister un utilisateur',
          '`+unbl <@user/id>` — Retirer de la blacklist',
          '`+showbl` — Afficher la blacklist',
          '`+wl <@user/id>` — Whitelister un utilisateur',
          '`+unwl <@user/id>` — Retirer de la whitelist',
          '`+showwl` — Afficher la whitelist',
          '',
          '**━━━━━━━━━ ADMINS & MODS ━━━━━━━━━**',
          '`+setadmin <@user/role>` — Ajouter un admin',
          '`+removeadmin <@user/role>` — Retirer un admin',
          '`+showadmin` — Afficher les admins',
          '`+setmod <@user/role>` — Ajouter un modérateur',
          '`+removemod <@user/role>` — Retirer un modérateur',
          '`+showmoderator` — Afficher les modérateurs',
          '',
          '**━━━━━━━━━ ANTI-RAID ━━━━━━━━━**',
          '`+antiraid on/off` — Activer anti-raid',
          '`+antispam on/off` — Activer anti-spam',
          '`+antilink on/off` — Bloquer les liens',
          '`+antimentions <nombre>` — Limiter les mentions',
          '`+verification on/off` — Système de vérification',
          '`+raidmode` — Mode raid (restreint tous les nouveaux)',
          '`+ipban <@user/id>` — Ban avec note anti-VPN',
          '`+note <@user/id> <texte>` — Ajouter une note sur un user',
          '`+shownotes <@user/id>` — Voir les notes sur un user',
        ].join('\n')).setFooter({ text: 'Admin Panel • Sécurité' }),

      config: new EmbedBuilder().setColor(COLOR.ADMIN).setTitle('⚙️ ADMIN PANEL — Configuration')
        .setDescription([
          '**━━━━━━━━━ LOGS ━━━━━━━━━**',
          '`+createlogs` — Créer catégorie + salons logs',
          '`+setlog <type> <#salon>` — Définir un salon de log',
          '`+showlogs` — Voir la config des logs',
          '',
          '**━━━━━━━━━ BOT ━━━━━━━━━**',
          '`+setprefix <prefix>` — Changer le préfixe',
          '`+setmuterole <@role>` — Définir le rôle mute',
          '`+setjoinrole <@role>` — Rôle auto à l\'arrivée',
          '`+setwelcome <#salon> <message>` — Message de bienvenue',
          '`+setleave <#salon> <message>` — Message de départ',
          '',
          '**━━━━━━━━━ INFOS ━━━━━━━━━**',
          '`+serverinfo` — Infos serveur',
          '`+userinfo <@user/id>` — Infos utilisateur',
          '`+roleinfo <@role>` — Infos sur un rôle',
          '`+channelinfo <#salon>` — Infos sur un salon',
          '`+botinfo` — Infos sur le bot',
          '`+auditlog` — Voir les dernières actions',
        ].join('\n')).setFooter({ text: 'Admin Panel • Configuration' }),
    };

    const keys   = Object.keys(pages);
    let current  = 0;

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('mod_page').setLabel('🔨 Modération').setStyle(ButtonStyle.Danger),
      new ButtonBuilder().setCustomId('ch_page').setLabel('📺 Salons').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('sec_page').setLabel('🛡️ Sécurité').setStyle(ButtonStyle.Danger),
      new ButtonBuilder().setCustomId('cfg_page').setLabel('⚙️ Config').setStyle(ButtonStyle.Secondary),
    );

    const msg = await message.reply({ embeds: [pages.moderation], components: [row] });
    const col = msg.createMessageComponentCollector({ componentType: ComponentType.Button, time: 120_000 });

    col.on('collect', async i => {
      if (i.user.id !== message.author.id) return i.reply({ content: 'Ce panel ne vous appartient pas.', ephemeral: true });
      const map = { mod_page: 'moderation', ch_page: 'channels', sec_page: 'security', cfg_page: 'config' };
      await i.update({ embeds: [pages[map[i.customId]]] });
    });

    col.on('end', () => msg.edit({ components: [] }).catch(() => {}));
  }
};
