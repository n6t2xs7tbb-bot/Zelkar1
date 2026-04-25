const { isMod } = require('../../utils/permissions');
const { error, noPerm } = require('../../utils/embeds');
const { load } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'shownotes',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const notes = load('notes');
    const list  = notes[message.guild.id]?.[target.id] || [];
    const e = new EmbedBuilder().setColor(COLOR.INFO).setTitle(`📝 Notes — ${target.user.tag}`)
      .setThumbnail(target.user.displayAvatarURL())
      .setDescription(list.length
        ? list.map((n, i) => `**${i+1}.** ${n.text}\n↳ Par **${n.by}** • <t:${Math.floor(new Date(n.at)/1000)}:R>`).join('\n\n')
        : 'Aucune note.')
      .setFooter({ text: `${list.length} note(s)` });
    message.reply({ embeds: [e] });
  }
};
