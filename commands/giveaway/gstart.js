const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { isMod }  = require('../../utils/permissions');
const { error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { COLOR }  = require('../../config');
const ms         = require('ms');

module.exports = {
  name: 'gstart',
  aliases: ['giveaway'],
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    // +gstart <durée> <gagnants> <#salon> <prix...>
    if (args.length < 4) return message.reply({ embeds: [error('Usage', '`+gstart <durée> <gagnants> <#salon> <prix>`')] });

    const duration   = ms(args[0]);
    if (!duration) return message.reply({ embeds: [error('Erreur', 'Durée invalide. Ex: 1h, 2d, 30m')] });
    const winners    = parseInt(args[1]);
    if (isNaN(winners) || winners < 1) return message.reply({ embeds: [error('Erreur', 'Nombre de gagnants invalide.')] });
    const channel    = message.mentions.channels.first() || message.guild.channels.cache.get(args[2]);
    if (!channel) return message.reply({ embeds: [error('Erreur', 'Salon introuvable.')] });
    const prize      = args.slice(3).join(' ');
    const endsAt     = Date.now() + duration;

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('giveaway_enter').setLabel('🎉 Participer').setStyle(ButtonStyle.Success),
    );

    const embed = new EmbedBuilder()
      .setColor(COLOR.GIVEAWAY)
      .setTitle(`🎉 GIVEAWAY — ${prize}`)
      .setDescription([
        `**Prix :** ${prize}`,
        `**Gagnants :** ${winners}`,
        `**Organisé par :** ${message.author}`,
        `**Se termine :** <t:${Math.floor(endsAt/1000)}:R>`,
        '',
        '> Cliquez sur **🎉 Participer** pour entrer !',
      ].join('\n'))
      .setFooter({ text: `${winners} gagnant(s) • Se termine` })
      .setTimestamp(endsAt);

    const gMsg = await channel.send({ embeds: [embed], components: [row] });

    // Sauvegarde
    const giveaways = load('giveaways');
    if (!giveaways[message.guild.id]) giveaways[message.guild.id] = {};
    giveaways[message.guild.id][gMsg.id] = {
      prize, winners, endsAt, channelId: channel.id,
      hostedBy: message.author.id,
      participants: [],
      status: 'active',
      messageId: gMsg.id,
    };
    save('giveaways', giveaways);

    message.reply({ embeds: [{ color: COLOR.SUCCESS, description: `✅ Giveaway créé dans <#${channel.id}> ! Se termine <t:${Math.floor(endsAt/1000)}:R>` }] });

    // Timer fin automatique
    setTimeout(() => endGiveaway(message.client, message.guild.id, channel.id, gMsg.id), duration);
  }
};

async function endGiveaway(client, guildId, channelId, messageId) {
  const giveaways = load('giveaways');
  const gw = giveaways[guildId]?.[messageId];
  if (!gw || gw.status !== 'active') return;

  gw.status = 'ended';
  save('giveaways', giveaways);

  try {
    const channel = await client.channels.fetch(channelId);
    const msg     = await channel.messages.fetch(messageId);

    const pool = gw.participants;
    if (!pool.length) {
      const noWin = new EmbedBuilder().setColor(0xED4245).setTitle(`🎉 GIVEAWAY TERMINÉ — ${gw.prize}`)
        .setDescription('Aucun participant. Personne n\'a gagné.');
      return msg.edit({ embeds: [noWin], components: [] });
    }

    const picked = [];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    for (let i = 0; i < Math.min(gw.winners, shuffled.length); i++) picked.push(shuffled[i]);

    const winEmbed = new EmbedBuilder().setColor(COLOR.GIVEAWAY)
      .setTitle(`🎊 GIVEAWAY TERMINÉ — ${gw.prize}`)
      .setDescription(`**Gagnant(s) :** ${picked.map(id => `<@${id}>`).join(', ')}\n**Prix :** ${gw.prize}`)
      .setTimestamp();

    await msg.edit({ embeds: [winEmbed], components: [] });
    channel.send({ content: `🎊 Félicitations ${picked.map(id => `<@${id}>`).join(', ')} ! Vous avez gagné **${gw.prize}** !` });
  } catch {}
}

module.exports.endGiveaway = endGiveaway;
