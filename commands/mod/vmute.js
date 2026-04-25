const { isMod, isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');

async function getTarget(message, args) {
  return message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
}

const commands = {
  vmute: { perm: isMod, action: async (t, r) => t.voice.setMute(true, r), label: 'Mute vocal' },
  vunmute: { perm: isMod, action: async (t, r) => t.voice.setMute(false, r), label: 'Unmute vocal' },
  deafen: { perm: isMod, action: async (t, r) => t.voice.setDeaf(true, r), label: 'Sourd' },
  undeafen: { perm: isMod, action: async (t, r) => t.voice.setDeaf(false, r), label: 'Enlever sourd' },
  disconnect: { perm: isAdmin, action: async (t, r) => t.voice.disconnect(r), label: 'Déconnecté du vocal' },
};

for (const [name, cfg] of Object.entries(commands)) {
  module.exports = { name, async execute(message, args) {
    if (!cfg.perm(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = await getTarget(message, args);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const reason = args.slice(1).join(' ') || 'Aucune raison';
    try {
      await cfg.action(target, reason);
      message.reply({ embeds: [success(cfg.label, `**${target.user.tag}** — ${cfg.label}`)] });
      logModeration(message.guild, { action: name.toUpperCase(), target: target.user.tag, by: message.author.tag, reason });
    } catch { message.reply({ embeds: [error('Erreur', 'Membre pas en vocal ou permission manquante.')] }); }
  }};
}
// Note: exporte seulement le dernier. Chaque commande est dans son propre fichier.
