const { EmbedBuilder } = require('discord.js');
const { isAdmin } = require('../../utils/permissions');
const { noPerm }  = require('../../utils/embeds');
const { load }    = require('../../data/db');
const { COLOR }   = require('../../config');

module.exports = {
  name: 'securitystatus',
  aliases: ['secstatus', 'secstt'],
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    const cfg  = load('slowmode');
    const g    = cfg[message.guild.id] || {};
    const on   = '🟢 Activé';
    const off  = '🔴 Désactivé';

    const e = new EmbedBuilder()
      .setColor(COLOR.ADMIN)
      .setTitle('🛡️ Statut des modules de sécurité')
      .addFields(
        { name: '🔗 Anti-lien',         value: g.antilink    ? on : off, inline: true },
        { name: '📩 Anti-invitation',    value: g.antiinvite  ? on : off, inline: true },
        { name: '🔇 Anti-spam',          value: g.antispam    ? on : off, inline: true },
        { name: '🚨 Anti-raid',          value: g.antiraid    ? on : off, inline: true },
        { name: '🔔 Anti-mentions',      value: g.antimentions ? `${on} (max ${g.antimentions})` : off, inline: true },
        { name: '💬 Mots bannis',        value: `${(g.bannedWords||[]).length} mot(s)`, inline: true },
        { name: '⚙️ Seuil spam',         value: g.antispamMsgs ? `${g.antispamMsgs} msgs/${g.antispamSecs}s` : 'Non configuré', inline: true },
      )
      .setFooter({ text: `Vérifié par ${message.author.tag}` })
      .setTimestamp();

    message.reply({ embeds: [e] });
  }
};
