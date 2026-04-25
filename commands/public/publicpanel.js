const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'publicpanel',
  aliases: ['panel', 'help'],
  description: 'Affiche le panel public',
  async execute(message) {
    const pages = {
      info: new EmbedBuilder().setColor(COLOR.PUBLIC).setTitle('📋 PANEL PUBLIC — Informations')
        .setDescription([
          '**━━━━━━━━━ PROFIL & STATS ━━━━━━━━━**',
          '`+userinfo [@user]` — Informations sur un membre',
          '`+avatar [@user]` — Afficher l\'avatar',
          '`+banner [@user]` — Afficher la bannière',
          '`+vcstats [@user]` — Statistiques vocales',
          '`+chatstats [@user]` — Statistiques de chat',
          '`+rank [@user]` — Voir son classement',
          '',
          '**━━━━━━━━━ SERVEUR ━━━━━━━━━**',
          '`+serverinfo` — Informations sur le serveur',
          '`+roleinfo <@role>` — Informations sur un rôle',
          '`+channelinfo [#salon]` — Informations sur un salon',
          '`+membercount` — Nombre de membres',
          '`+boosts` — Boosts du serveur',
          '`+roles` — Liste des rôles',
          '',
          '**━━━━━━━━━ INVITATIONS ━━━━━━━━━**',
          '`+myinvites` — Voir ses invitations',
          '`+inviteleaderboard` — Top invitations',
          '`+createinvite` — Créer une invitation',
        ].join('\n')).setFooter({ text: 'Panel Public • Informations' }),

      fun: new EmbedBuilder().setColor(COLOR.PUBLIC).setTitle('🎮 PANEL PUBLIC — Divertissement')
        .setDescription([
          '**━━━━━━━━━ JEU ━━━━━━━━━**',
          '`+8ball <question>` — Boule magique',
          '`+coinflip` — Pile ou face',
          '`+dice [faces]` — Lancer un dé',
          '`+rps <pierre/feuille/ciseaux>` — Pierre-feuille-ciseaux',
          '`+slots` — Machine à sous',
          '',
          '**━━━━━━━━━ SOCIAL ━━━━━━━━━**',
          '`+hug <@user>` — Faire un câlin',
          '`+pat <@user>` — Caresser la tête',
          '`+highfive <@user>` — Taper dans la main',
          '`+kiss <@user>` — Bisou',
          '`+wave <@user>` — Saluer',
          '',
          '**━━━━━━━━━ UTILITAIRE ━━━━━━━━━**',
          '`+poll <question>` — Créer un sondage rapide',
          '`+remind <durée> <message>` — Rappel personnel',
          '`+translate <lang> <texte>` — Traduire un texte',
          '`+weather <ville>` — Météo',
          '`+color <#hex>` — Aperçu d\'une couleur',
        ].join('\n')).setFooter({ text: 'Panel Public • Divertissement' }),

      ticket: new EmbedBuilder().setColor(COLOR.PUBLIC).setTitle('🎫 PANEL PUBLIC — Tickets & Support')
        .setDescription([
          '**━━━━━━━━━ TICKETS ━━━━━━━━━**',
          '`+ticket` — Ouvrir un ticket de support',
          '`+closeticket` — Fermer votre ticket',
          '`+ticketstatus` — Voir le statut de votre ticket',
          '',
          '**━━━━━━━━━ AIDE ━━━━━━━━━**',
          '`+publicpanel` — Afficher ce panel',
          '`+ping` — Latence du bot',
          '`+uptime` — Temps de fonctionnement du bot',
          '`+prefix` — Voir le préfixe actuel',
          '`+report <@user> <raison>` — Signaler un membre',
        ].join('\n')).setFooter({ text: 'Panel Public • Tickets & Support' }),
    };

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('pub_info').setLabel('ℹ️ Infos').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('pub_fun').setLabel('🎮 Fun').setStyle(ButtonStyle.Success),
      new ButtonBuilder().setCustomId('pub_ticket').setLabel('🎫 Support').setStyle(ButtonStyle.Secondary),
    );

    const msg = await message.reply({ embeds: [pages.info], components: [row] });
    const col = msg.createMessageComponentCollector({ componentType: ComponentType.Button, time: 120_000 });
    col.on('collect', async i => {
      if (i.user.id !== message.author.id) return i.reply({ content: 'Ce panel ne vous appartient pas.', ephemeral: true });
      const map = { pub_info: 'info', pub_fun: 'fun', pub_ticket: 'ticket' };
      await i.update({ embeds: [pages[map[i.customId]]] });
    });
    col.on('end', () => msg.edit({ components: [] }).catch(() => {}));
  }
};
