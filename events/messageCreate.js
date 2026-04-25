// Ce fichier gère les messages entrants + tous les filtres de sécurité

const { PREFIX }   = require('../config');
const { logChat }  = require('../utils/logger');
const { load, save } = require('../data/db');
const { isAdmin, isMod } = require('../utils/permissions');

const URL_REGEX    = /(https?:\/\/[^\s]+)/gi;
const INVITE_REGEX = /(discord\.(gg|io|me|li)|discordapp\.com\/invite)\/[a-zA-Z0-9]+/gi;
const EMOJI_REGEX  = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff]|<a?:[a-zA-Z0-9_]+:\d+>)/g;

const spamTracker = new Map();

module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    if (message.author.bot || !message.guild) return;

    const gid     = message.guild.id;
    const uid     = message.author.id;
    const cfg     = (load('slowmode')[gid]) || {};
    const content = message.content;

    // Stats chat
    const stats = load('chatstats');
    if (!stats[gid]) stats[gid] = {};
    if (!stats[gid][uid]) stats[gid][uid] = { messages: 0, chars: 0 };
    stats[gid][uid].messages++;
    stats[gid][uid].chars += content.length;
    save('chatstats', stats);

    const isStaff = message.member && (isAdmin(message.member) || isMod(message.member));

    if (!isStaff) {
      // Blacklist
      const bl = load('blacklist');
      if ((bl[gid] || []).includes(uid)) {
        try { await message.delete(); } catch {} return;
      }

      // Anti-lien
      if (cfg.antilink && URL_REGEX.test(content)) {
        try { await message.delete(); } catch {}
        const w = await message.channel.send({ content: `${message.author} ❌ Les liens ne sont pas autorisés.` });
        setTimeout(() => w.delete().catch(() => {}), 5000); return;
      }

      // Anti-invitation
      if (cfg.antiinvite && !cfg.antilink && INVITE_REGEX.test(content)) {
        try { await message.delete(); } catch {}
        const w = await message.channel.send({ content: `${message.author} ❌ Les invitations Discord ne sont pas autorisées.` });
        setTimeout(() => w.delete().catch(() => {}), 5000); return;
      }

      // Anti-mentions
      if (cfg.antimentions && cfg.antimentions > 0) {
        const nb = message.mentions.users.size + message.mentions.roles.size;
        if (nb > cfg.antimentions) {
          try { await message.delete(); } catch {}
          const w = await message.channel.send({ content: `${message.author} ❌ Trop de mentions (max ${cfg.antimentions}).` });
          setTimeout(() => w.delete().catch(() => {}), 5000); return;
        }
      }

      // Anti-emoji
      if (cfg.antiemoji && cfg.antiemoji > 0) {
        const count = (content.match(EMOJI_REGEX) || []).length;
        if (count > cfg.antiemoji) {
          try { await message.delete(); } catch {}
          const w = await message.channel.send({ content: `${message.author} ❌ Trop d'émojis (max ${cfg.antiemoji}).` });
          setTimeout(() => w.delete().catch(() => {}), 5000); return;
        }
      }

      // Anti-caps
      if (cfg.anticaps && cfg.anticaps > 0 && content.length > 10) {
        const letters = content.replace(/[^a-zA-Z]/g, '');
        if (letters.length > 5) {
          const ratio = (letters.replace(/[^A-Z]/g, '').length / letters.length) * 100;
          if (ratio >= cfg.anticaps) {
            try { await message.delete(); } catch {}
            const w = await message.channel.send({ content: `${message.author} ❌ Évitez les majuscules excessives.` });
            setTimeout(() => w.delete().catch(() => {}), 5000); return;
          }
        }
      }

      // Mots bannis
      if (cfg.bannedWords?.length) {
        const lower = content.toLowerCase();
        const found = cfg.bannedWords.find(w => lower.includes(w));
        if (found) {
          try { await message.delete(); } catch {}
          const w = await message.channel.send({ content: `${message.author} ❌ Message interdit.` });
          setTimeout(() => w.delete().catch(() => {}), 5000); return;
        }
      }

      // Anti-spam
      if (cfg.antispam) {
        const maxMsgs = cfg.antispamMsgs || 5;
        const maxMs   = (cfg.antispamSecs || 3) * 1000;
        if (!spamTracker.has(gid)) spamTracker.set(gid, new Map());
        const gt = spamTracker.get(gid);
        if (!gt.has(uid)) gt.set(uid, []);
        const now   = Date.now();
        const times = gt.get(uid).filter(t => now - t < maxMs);
        times.push(now);
        gt.set(uid, times);
        if (times.length >= maxMsgs) {
          try {
            await message.member.timeout(60_000, 'Anti-spam');
            gt.set(uid, []);
            const w = await message.channel.send({ content: `${message.author} ⚠️ Spam détecté ! Mute 1 minute.` });
            setTimeout(() => w.delete().catch(() => {}), 8000);
          } catch {}
        }
      }
    }

    if (!content.startsWith(PREFIX)) return;
    const args    = content.slice(PREFIX.length).trim().split(/ +/);
    const cmdName = args.shift().toLowerCase();
    const cmd     = client.commands.get(cmdName);
    if (!cmd) return;
    try {
      await cmd.execute(message, args, client);
      logChat(message.guild, 'cmd', { author: message.author.tag, cmd: content, channelId: message.channel.id });
    } catch (e) {
      console.error(`Erreur commande ${cmdName}:`, e);
      message.reply({ embeds: [{ color: 0xED4245, description: `❌ Erreur: ${e.message}` }] }).catch(() => {});
    }
  }
};
