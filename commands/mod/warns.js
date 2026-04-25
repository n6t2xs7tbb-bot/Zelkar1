const { isMod } = require('../../utils/permissions');
const { error, noPerm } = require('../../utils/embeds');
const { load } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'warns',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });

    const warns = load('warns');
    const list  = (warns[message.guild.id]?.[target.id]) || [];

    const e = new EmbedBuilder().setColor(COLOR.WARNING)
      .setTitle(`⚠️ Warns — ${target.user.tag}`)
      .setThumbnail(target.user.displayAvatarURL())
      .setDescription(list.length ? list.map((w, i) => `**${i+1}.** \`${w.id}\` — ${w.reason}\n↳ Par **${w.by}** • <t:${Math.floor(new Date(w.at)/1000)}:R>`).join('\n\n') : 'Aucun warn.')
      .setFooter({ text: `Total : ${list.length} warn(s)` });

    message.reply({ embeds: [e] });
  }
};
