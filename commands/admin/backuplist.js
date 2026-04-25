const { isAdmin } = require('../../utils/permissions');
const { noPerm }  = require('../../utils/embeds');
const { load }    = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR }   = require('../../config');

module.exports = {
  name: 'backuplist',
  async execute(message) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });

    const data    = load('logs');
    const backups = data.__backups__ || {};
    const guildBackups = Object.values(backups).filter(b => b.guildId === message.guild.id);

    const e = new EmbedBuilder().setColor(COLOR.ADMIN).setTitle('💾 Sauvegardes disponibles')
      .setDescription(guildBackups.length
        ? guildBackups.map((b, i) =>
            `**${i+1}.** \`${b.id}\`\n↳ Créée <t:${Math.floor(new Date(b.createdAt)/1000)}:R> par **${b.createdBy}** | ${b.channels.length} salons | ${b.roles.length} rôles`
          ).join('\n\n')
        : 'Aucune sauvegarde disponible.\nUtilisez `+createbackup` pour en créer une.')
      .setFooter({ text: `${guildBackups.length} sauvegarde(s)` })
      .setTimestamp();

    message.reply({ embeds: [e] });
  }
};
