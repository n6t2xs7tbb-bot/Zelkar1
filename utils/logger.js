const { EmbedBuilder } = require('discord.js');
const { load }         = require('../data/db');

async function sendLog(guild, type, embed) {
  const logs = load('logs');
  const guildLogs = logs[guild.id];
  if (!guildLogs) return;
  const channelId = guildLogs[type];
  if (!channelId) return;
  try {
    const channel = await guild.channels.fetch(channelId);
    if (channel) await channel.send({ embeds: [embed] });
  } catch {}
}

async function logChat(guild, action, data) {
  const e = new EmbedBuilder().setTimestamp();
  if (action === 'delete') {
    e.setColor(0xED4245).setTitle('🗑️ Message supprimé')
      .addFields(
        { name: 'Auteur',   value: `${data.author} (${data.authorId})`, inline: true },
        { name: 'Salon',    value: `<#${data.channelId}>`,              inline: true },
        { name: 'Contenu',  value: data.content?.slice(0,1000) || '*Vide/Media*' }
      );
  } else if (action === 'edit') {
    e.setColor(0xFEE75C).setTitle('✏️ Message modifié')
      .addFields(
        { name: 'Auteur',  value: `${data.author}`,    inline: true },
        { name: 'Salon',   value: `<#${data.channelId}>`, inline: true },
        { name: 'Avant',   value: data.oldContent?.slice(0,500) || '*Vide*' },
        { name: 'Après',   value: data.newContent?.slice(0,500) || '*Vide*' }
      );
  } else if (action === 'cmd') {
    e.setColor(0x5865F2).setTitle('⚙️ Commande utilisée')
      .addFields(
        { name: 'Auteur',   value: `${data.author}`,     inline: true },
        { name: 'Commande', value: `\`${data.cmd}\``,    inline: true },
        { name: 'Salon',    value: `<#${data.channelId}>`, inline: true }
      );
  }
  if (action === 'cmd') return sendLog(guild, 'cmd-logs', e);
  return sendLog(guild, 'chat-logs', e);
}

async function logVoice(guild, action, data) {
  const e = new EmbedBuilder().setTimestamp();
  const colors = { join: 0x57F287, leave: 0xED4245, mute: 0xFEE75C, unmute: 0x57F287, deafen: 0xFF8C00, move: 0x5865F2 };
  const icons  = { join: '🟢', leave: '🔴', mute: '🔇', unmute: '🔊', deafen: '🙉', move: '↔️' };
  e.setColor(colors[action] || 0x5865F2)
   .setTitle(`${icons[action] || '🎙️'} Vocal — ${action}`)
   .addFields({ name: 'Membre', value: `${data.member}`, inline: true });
  if (data.channel)    e.addFields({ name: 'Salon', value: `${data.channel}`, inline: true });
  if (data.oldChannel) e.addFields({ name: 'Depuis', value: `${data.oldChannel}`, inline: true });
  if (data.newChannel) e.addFields({ name: 'Vers',   value: `${data.newChannel}`, inline: true });
  return sendLog(guild, 'vc-logs', e);
}

async function logSettings(guild, action, data) {
  const e = new EmbedBuilder().setColor(0xFF8C00).setTitle(`⚙️ Paramètre modifié — ${action}`)
    .addFields({ name: 'Par', value: `${data.by}`, inline: true })
    .setTimestamp();
  if (data.detail) e.setDescription(data.detail);
  return sendLog(guild, 'settings-logs', e);
}

async function logModeration(guild, data) {
  const e = new EmbedBuilder().setColor(0xFF0000).setTitle(`🔨 Action de modération — ${data.action}`)
    .addFields(
      { name: 'Cible',    value: `${data.target}`, inline: true },
      { name: 'Par',      value: `${data.by}`,     inline: true },
      { name: 'Raison',   value: data.reason || 'Aucune raison fournie' }
    ).setTimestamp();
  if (data.duration) e.addFields({ name: 'Durée', value: data.duration, inline: true });
  return sendLog(guild, 'mod-logs', e);
}

async function logJoin(guild, member) {
  const e = new EmbedBuilder().setColor(0x57F287).setTitle('📥 Membre rejoint')
    .setThumbnail(member.user.displayAvatarURL())
    .addFields(
      { name: 'Membre',   value: `${member} (${member.id})`, inline: true },
      { name: 'Compte créé', value: `<t:${Math.floor(member.user.createdTimestamp/1000)}:R>`, inline: true },
      { name: 'Membres total', value: `${guild.memberCount}`, inline: true }
    ).setTimestamp();
  return sendLog(guild, 'join-logs', e);
}

async function logLeave(guild, member) {
  const e = new EmbedBuilder().setColor(0xED4245).setTitle('📤 Membre parti')
    .setThumbnail(member.user.displayAvatarURL())
    .addFields(
      { name: 'Membre',   value: `${member.user.tag} (${member.id})`, inline: true },
      { name: 'A rejoint', value: `<t:${Math.floor(member.joinedTimestamp/1000)}:R>`, inline: true }
    ).setTimestamp();
  return sendLog(guild, 'join-logs', e);
}

async function logRole(guild, data) {
  const e = new EmbedBuilder().setColor(0x5865F2).setTitle(`🏷️ Rôle ${data.action}`)
    .addFields(
      { name: 'Membre', value: `${data.member}`, inline: true },
      { name: 'Rôle',   value: `${data.role}`,   inline: true },
      { name: 'Par',    value: `${data.by}`,      inline: true }
    ).setTimestamp();
  return sendLog(guild, 'settings-logs', e);
}

module.exports = { sendLog, logChat, logVoice, logSettings, logModeration, logJoin, logLeave, logRole };
