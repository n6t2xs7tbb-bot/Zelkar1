const { EmbedBuilder, AuditLogEvent } = require('discord.js');
const { isAdmin } = require('../../utils/permissions');
const { noPerm }  = require('../../utils/embeds');
const { COLOR }   = require('../../config');

const ACTION_LABELS = {
  [AuditLogEvent.MemberBan]:     '🔨 Ban',
  [AuditLogEvent.MemberUnban]:   '✅ Unban',
  [AuditLogEvent.MemberKick]:    '👢 Kick',
  [AuditLogEvent.MemberUpdate]:  '✏️ Modif membre',
  [AuditLogEvent.ChannelCreate]: '📺 Salon créé',
  [AuditLogEvent.ChannelDelete]: '🗑️ Salon supprimé',
  [AuditLogEvent.RoleCreate]:    '🏷️ Rôle créé',
  [AuditLogEvent.RoleDelete]:    '🗑️ Rôle supprimé',
  [AuditLogEvent.MessageDelete]: '🗑️ Message supprimé',
};

module.exports = {
  name: 'auditlog',
  aliases: ['audit'],
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    const entries = await message.guild.fetchAuditLogs({ limit: 10 });
    const lines   = entries.entries.map(e => {
      const label  = ACTION_LABELS[e.action] || `Action ${e.action}`;
      const by     = e.executor ? `**${e.executor.tag}**` : 'Inconnu';
      const target = e.target?.tag || e.target?.name || e.target?.id || '—';
      return `${label} — ${by} → ${target} (<t:${Math.floor(e.createdTimestamp/1000)}:R>)`;
    });

    const e = new EmbedBuilder()
      .setColor(COLOR.ADMIN)
      .setTitle('📋 Audit Log — 10 dernières actions')
      .setDescription(lines.join('\n') || 'Aucune entrée.')
      .setTimestamp();

    message.reply({ embeds: [e] });
  }
};
