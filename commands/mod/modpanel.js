const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');
const { isMod } = require('../../utils/permissions');
const { noPerm } = require('../../utils/embeds');
const { COLOR } = require('../../config');

module.exports = {
  name: 'modpanel',
  aliases: ['mp'],
  description: 'Affiche le panel modérateur',
  async execute(message) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });

    const pages = {
      sanctions: new EmbedBuilder().setColor(COLOR.MOD).setTitle('🛡️ MOD PANEL — Sanctions')
        .setDescription([
          '**━━━━━━━━━ MUTES ━━━━━━━━━**',
          '`+mute <@user/id> [raison]` — Mute un membre',
          '`+tempmute <@user/id> <durée> [raison]` — Mute temporaire (ex: 30m, 1h)',
          '`+unmute <@user/id>` — Unmute un membre',
          '`+vmute <@user/id>` — Mute vocal',
          '`+vunmute <@user/id>` — Unmute vocal',
          '`+deafen <@user/id>` — Rendre sourd en vocal',
          '`+undeafen <@user/id>` — Enlever sourd',
          '',
          '**━━━━━━━━━ WARNS ━━━━━━━━━**',
          '`+warn <@user/id> <raison>` — Avertir un membre',
          '`+unwarn <@user/id> <id_warn>` — Supprimer un avertissement',
          '`+clearwarns <@user/id>` — Effacer tous les warns',
          '`+warns <@user/id>` — Voir les avertissements',
          '',
          '**━━━━━━━━━ KICK ━━━━━━━━━**',
          '`+kick <@user/id> [raison]` — Expulser un membre',
          '',
          '**━━━━━━━━━ NOTES ━━━━━━━━━**',
          '`+note <@user/id> <texte>` — Ajouter une note',
          '`+shownotes <@user/id>` — Voir les notes',
        ].join('\n')).setFooter({ text: 'Mod Panel • Sanctions' }),

      salon: new EmbedBuilder().setColor(COLOR.MOD).setTitle('🛡️ MOD PANEL — Salons')
        .setDescription([
          '**━━━━━━━━━ GESTION SALONS ━━━━━━━━━**',
          '`+lock [#salon]` — Verrouiller un salon',
          '`+unlock [#salon]` — Déverrouiller un salon',
          '`+slowmode [#salon] <secondes>` — Activer le mode lent',
          '`+purge <nombre> [@user]` — Supprimer des messages',
          '`+setnick <@user> <pseudo>` — Changer le pseudo',
          '',
          '**━━━━━━━━━ VOCAL ━━━━━━━━━**',
          '`+disconnect <@user>` — Déconnecter du vocal',
          '`+move <@user> <#salon_vocal>` — Déplacer en vocal',
          '',
          '**━━━━━━━━━ INFOS ━━━━━━━━━**',
          '`+userinfo <@user/id>` — Infos sur un membre',
          '`+serverinfo` — Infos sur le serveur',
          '`+warns <@user/id>` — Warns d\'un membre',
          '`+shownotes <@user/id>` — Notes sur un membre',
        ].join('\n')).setFooter({ text: 'Mod Panel • Salons' }),
    };

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('mod_sanctions').setLabel('⚠️ Sanctions').setStyle(ButtonStyle.Danger),
      new ButtonBuilder().setCustomId('mod_salon').setLabel('📺 Salons').setStyle(ButtonStyle.Primary),
    );

    const msg = await message.reply({ embeds: [pages.sanctions], components: [row] });
    const col = msg.createMessageComponentCollector({ componentType: ComponentType.Button, time: 120_000 });
    col.on('collect', async i => {
      if (i.user.id !== message.author.id) return i.reply({ content: 'Ce panel ne vous appartient pas.', ephemeral: true });
      const map = { mod_sanctions: 'sanctions', mod_salon: 'salon' };
      await i.update({ embeds: [pages[map[i.customId]]] });
    });
    col.on('end', () => msg.edit({ components: [] }).catch(() => {}));
  }
};
