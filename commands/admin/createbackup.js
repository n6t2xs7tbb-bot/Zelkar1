const { isAdmin }    = require('../../utils/permissions');
const { success, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR }      = require('../../config');

module.exports = {
  name: 'createbackup',
  aliases: ['backup'],
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    const wait = await message.reply({ embeds: [{ color: COLOR.ADMIN, description: '⏳ Création de la sauvegarde en cours...' }] });

    try {
      const guild = message.guild;
      await guild.fetch();

      // ── Channels ────────────────────────────────────────────────────────────
      const channels = guild.channels.cache.map(ch => ({
        id:       ch.id,
        name:     ch.name,
        type:     ch.type,
        parentId: ch.parentId,
        position: ch.position,
        topic:    ch.topic || null,
        nsfw:     ch.nsfw || false,
        rateLimitPerUser: ch.rateLimitPerUser || 0,
        permissionOverwrites: ch.permissionOverwrites?.cache.map(p => ({
          id:    p.id,
          type:  p.type,
          allow: p.allow.bitfield.toString(),
          deny:  p.deny.bitfield.toString(),
        })) || [],
      }));

      // ── Roles ────────────────────────────────────────────────────────────────
      const roles = guild.roles.cache
        .filter(r => r.id !== guild.id)
        .map(r => ({
          id:          r.id,
          name:        r.name,
          color:       r.color,
          hoist:       r.hoist,
          mentionable: r.mentionable,
          position:    r.position,
          permissions: r.permissions.bitfield.toString(),
        }));

      // ── Guild Settings ───────────────────────────────────────────────────────
      const settings = {
        name:                  guild.name,
        description:           guild.description,
        verificationLevel:     guild.verificationLevel,
        explicitContentFilter: guild.explicitContentFilter,
        defaultMessageNotifications: guild.defaultMessageNotifications,
        systemChannelId:       guild.systemChannelId,
        afkChannelId:          guild.afkChannelId,
        afkTimeout:            guild.afkTimeout,
        preferredLocale:       guild.preferredLocale,
      };

      // ── Bans ────────────────────────────────────────────────────────────────
      const bans = (await guild.bans.fetch()).map(b => ({
        userId: b.user.id,
        userTag: b.user.tag,
        reason: b.reason,
      }));

      // ── Données bot ─────────────────────────────────────────────────────────
      const botData = {
        admins:    load('admins')[guild.id]    || [],
        mods:      load('mods')[guild.id]      || [],
        whitelist: load('whitelist')[guild.id] || [],
        blacklist: load('blacklist')[guild.id] || [],
        security:  load('slowmode')[guild.id]  || {},
        logs:      load('logs')[guild.id]      || {},
      };

      const backupId = `${guild.id}-${Date.now()}`;
      const backup   = {
        id:        backupId,
        guildId:   guild.id,
        guildName: guild.name,
        createdAt: new Date().toISOString(),
        createdBy: message.author.tag,
        channels, roles, settings, bans, botData,
      };

      // Stocker la backup
      const backups = load('logs'); // on utilise logs pour stocker les backups
      if (!backups.__backups__) backups.__backups__ = {};
      backups.__backups__[backupId] = backup;
      save('logs', backups);

      const e = new EmbedBuilder().setColor(COLOR.SUCCESS)
        .setTitle('💾 Sauvegarde créée')
        .addFields(
          { name: '🆔 ID Backup',      value: `\`${backupId}\``,            inline: false },
          { name: '📅 Créée le',       value: `<t:${Math.floor(Date.now()/1000)}:F>`, inline: true },
          { name: '👤 Par',            value: message.author.tag,            inline: true },
          { name: '📺 Salons',         value: `${channels.length}`,          inline: true },
          { name: '🏷️ Rôles',          value: `${roles.length}`,             inline: true },
          { name: '🔨 Bans',           value: `${bans.length}`,              inline: true },
        )
        .setDescription(`> Utilisez \`+backupload ${backupId}\` pour restaurer cette sauvegarde.\n> ⚠️ La restauration écrase la configuration actuelle.`)
        .setTimestamp();

      wait.edit({ embeds: [e] });
    } catch (err) {
      wait.edit({ embeds: [{ color: 0xED4245, description: `❌ Erreur lors de la sauvegarde : ${err.message}` }] });
    }
  }
};
