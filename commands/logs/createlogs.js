const { PermissionFlagsBits, ChannelType } = require('discord.js');
const { isAdmin }  = require('../../utils/permissions');
const { success, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');

const LOG_CHANNELS = [
  { name: 'chat-logs',     desc: 'Messages supprimés, modifiés, commandes' },
  { name: 'vc-logs',       desc: 'Activité vocale (join, leave, mute...)' },
  { name: 'cmd-logs',      desc: 'Commandes utilisées' },
  { name: 'settings-logs', desc: 'Modifications serveur et rôles' },
  { name: 'mod-logs',      desc: 'Actions de modération (ban, kick, mute...)' },
  { name: 'join-logs',     desc: 'Arrivées et départs membres' },
  { name: 'invite-logs',   desc: 'Invitations créées et utilisées' },
  { name: 'ticket-logs',   desc: 'Création et fermeture de tickets' },
  { name: 'boost-logs',    desc: 'Boosts du serveur' },
  { name: 'warn-logs',     desc: 'Avertissements donnés aux membres' },
  { name: 'role-logs',     desc: 'Ajout et retrait de rôles' },
];

module.exports = {
  name: 'createlogs',
  description: 'Crée la catégorie et tous les salons de logs',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    await message.reply({ embeds: [{ color: 0x5865F2, description: '⏳ Création des salons de logs en cours...' }] });

    // Catégorie
    const category = await message.guild.channels.create({
      name: '📋 LOGS',
      type: ChannelType.GuildCategory,
      permissionOverwrites: [
        { id: message.guild.id, deny: [PermissionFlagsBits.ViewChannel] },
        { id: message.guild.members.me.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
      ]
    });

    const logs = load('logs');
    if (!logs[message.guild.id]) logs[message.guild.id] = {};

    for (const ch of LOG_CHANNELS) {
      const created = await message.guild.channels.create({
        name: ch.name,
        type: ChannelType.GuildText,
        parent: category.id,
        topic: ch.desc,
        permissionOverwrites: [
          { id: message.guild.id, deny: [PermissionFlagsBits.ViewChannel] },
          { id: message.guild.members.me.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] },
        ]
      });
      logs[message.guild.id][ch.name] = created.id;
    }

    save('logs', logs);

    const list = LOG_CHANNELS.map(c => `• **${c.name}** — ${c.desc}`).join('\n');
    message.reply({ embeds: [success('Logs créés !', `Catégorie et ${LOG_CHANNELS.length} salons créés :\n\n${list}`)] });
  }
};
