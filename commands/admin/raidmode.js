const { isAdmin } = require('../../utils/permissions');
const { success, noPerm } = require('../../utils/embeds');
const { logModeration } = require('../../utils/logger');

module.exports = {
  name: 'raidmode',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    const TEN_MINUTES = 10 * 60 * 1000;
    const now         = Date.now();

    await message.reply({ embeds: [{ color: 0xFF0000, description: '⚠️ Mode raid activé — Kick des membres récents en cours...' }] });

    const members = await message.guild.members.fetch();
    const recent  = members.filter(m =>
      !m.user.bot &&
      m.joinedTimestamp &&
      (now - m.joinedTimestamp) < TEN_MINUTES &&
      m.id !== message.guild.ownerId
    );

    let kicked = 0;
    for (const [, member] of recent) {
      try {
        await member.kick('Mode raid activé');
        kicked++;
      } catch {}
    }

    message.reply({ embeds: [success('🚨 Mode Raid', `**${kicked}** membre(s) ayant rejoint dans les 10 dernières minutes ont été expulsés.`)] });
    logModeration(message.guild, { action: 'RAIDMODE', target: `${kicked} membres récents`, by: message.author.tag, reason: 'Mode raid activé' });
  }
};
