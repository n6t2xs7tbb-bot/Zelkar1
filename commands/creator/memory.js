const { EmbedBuilder } = require('discord.js');
const { isCreator } = require('../../utils/permissions');
const { noPerm }    = require('../../utils/embeds');
const { COLOR }     = require('../../config');

module.exports = {
  name: 'memory',
  async execute(message, args, client) {
    if (!isCreator(message.author.id)) return message.reply({ embeds: [noPerm()] });
    const mem  = process.memoryUsage();
    const fmt  = b => `${(b / 1024 / 1024).toFixed(2)} MB`;
    const up   = process.uptime();
    const h    = Math.floor(up / 3600);
    const m    = Math.floor((up % 3600) / 60);
    const s    = Math.floor(up % 60);

    const e = new EmbedBuilder().setColor(COLOR.CREATOR).setTitle('💻 Statut bot')
      .addFields(
        { name: '🧠 Heap utilisé',  value: fmt(mem.heapUsed),  inline: true },
        { name: '🧠 Heap total',    value: fmt(mem.heapTotal),  inline: true },
        { name: '📦 RSS',           value: fmt(mem.rss),        inline: true },
        { name: '⏱️ Uptime',        value: `${h}h ${m}m ${s}s`, inline: true },
        { name: '🌍 Serveurs',      value: `${client.guilds.cache.size}`, inline: true },
        { name: '👥 Utilisateurs',  value: `${client.users.cache.size}`, inline: true },
        { name: '🔌 Node.js',       value: process.version,     inline: true },
        { name: '📡 Ping WS',       value: `${client.ws.ping}ms`, inline: true },
      ).setTimestamp();
    message.reply({ embeds: [e] });
  }
};
