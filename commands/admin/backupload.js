const { ChannelType, PermissionsBitField } = require('discord.js');
const { isAdmin }    = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR }      = require('../../config');

module.exports = {
  name: 'backupload',
  aliases: ['loadbackup', 'restorebackup'],
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    const backupId = args[0];
    if (!backupId) return message.reply({ embeds: [error('Usage', '`+backupload <backupId>`')] });

    const backups = load('logs');
    const backup  = backups.__backups__?.[backupId];
    if (!backup) return message.reply({ embeds: [error('Erreur', `Backup \`${backupId}\` introuvable.\nUtilisez \`+backuplist\` pour voir les sauvegardes.`)] });

    const wait = await message.reply({ embeds: [{ color: COLOR.WARNING, description: `⚠️ Restauration de la backup \`${backupId}\` en cours...\n\n> Cela peut prendre plusieurs minutes.` }] });

    const guild = message.guild;
    let restored = { roles: 0, channels: 0, botData: false };

    try {
      // ── Restaurer les données bot ─────────────────────────────────────────
      if (backup.botData) {
        const admins = load('admins');
        const mods   = load('mods');
        const wl     = load('whitelist');
        const bl     = load('blacklist');
        const sec    = load('slowmode');
        const logs   = load('logs');

        admins[guild.id]    = backup.botData.admins    || [];
        mods[guild.id]      = backup.botData.mods      || [];
        wl[guild.id]        = backup.botData.whitelist || [];
        bl[guild.id]        = backup.botData.blacklist || [];
        sec[guild.id]       = backup.botData.security  || {};
        logs[guild.id]      = backup.botData.logs      || {};

        save('admins', admins);
        save('mods', mods);
        save('whitelist', wl);
        save('blacklist', bl);
        save('slowmode', sec);
        // Préserver les backups
        logs.__backups__ = backups.__backups__;
        save('logs', logs);
        restored.botData = true;
      }

      // ── Restaurer les rôles (hors @everyone) ─────────────────────────────
      for (const roleData of backup.roles.sort((a, b) => a.position - b.position)) {
        try {
          const existing = guild.roles.cache.find(r => r.name === roleData.name && r.id !== guild.id);
          if (!existing) {
            await guild.roles.create({
              name:        roleData.name,
              color:       roleData.color,
              hoist:       roleData.hoist,
              mentionable: roleData.mentionable,
              permissions: BigInt(roleData.permissions),
              reason:      `Restauration backup ${backupId}`,
            });
            restored.roles++;
          }
        } catch {}
      }

      // ── Restaurer les paramètres du serveur ───────────────────────────────
      try {
        await guild.setVerificationLevel(backup.settings.verificationLevel);
        await guild.setExplicitContentFilter(backup.settings.explicitContentFilter);
        await guild.setDefaultMessageNotifications(backup.settings.defaultMessageNotifications);
        await guild.setPreferredLocale(backup.settings.preferredLocale);
      } catch {}

      // ── Restaurer les catégories ──────────────────────────────────────────
      const catBackups = backup.channels.filter(c => c.type === ChannelType.GuildCategory);
      const catMap     = new Map();
      for (const cat of catBackups) {
        try {
          const created = await guild.channels.create({ name: cat.name, type: ChannelType.GuildCategory, reason: `Backup ${backupId}` });
          catMap.set(cat.id, created.id);
          restored.channels++;
        } catch {}
      }

      // ── Restaurer les salons textuels ─────────────────────────────────────
      const textBackups = backup.channels.filter(c => c.type === ChannelType.GuildText);
      for (const ch of textBackups) {
        try {
          await guild.channels.create({
            name:             ch.name,
            type:             ChannelType.GuildText,
            topic:            ch.topic,
            nsfw:             ch.nsfw,
            rateLimitPerUser: ch.rateLimitPerUser,
            parent:           catMap.get(ch.parentId) || null,
            reason:           `Backup ${backupId}`,
          });
          restored.channels++;
        } catch {}
      }

      const e = new EmbedBuilder().setColor(COLOR.SUCCESS)
        .setTitle('✅ Backup restaurée')
        .addFields(
          { name: '🆔 Backup ID',    value: `\`${backupId}\``,       inline: true },
          { name: '📅 Sauvegardée',  value: `<t:${Math.floor(new Date(backup.createdAt)/1000)}:R>`, inline: true },
          { name: '🏷️ Rôles',        value: `${restored.roles}`,      inline: true },
          { name: '📺 Salons',       value: `${restored.channels}`,   inline: true },
          { name: '⚙️ Données bot',  value: restored.botData ? '✅' : '❌', inline: true },
        )
        .setTimestamp();

      wait.edit({ embeds: [e] });
    } catch (err) {
      wait.edit({ embeds: [{ color: 0xED4245, description: `❌ Erreur lors de la restauration : ${err.message}` }] });
    }
  }
};
