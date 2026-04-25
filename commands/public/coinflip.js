const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'coinflip',
  aliases: ['cf', 'flip'],
  async execute(message) {
    const result = Math.random() < 0.5 ? '🪙 PILE' : '🪙 FACE';
    message.reply({ embeds: [new EmbedBuilder().setColor(COLOR.DEFAULT).setTitle('🪙 Pile ou Face').setDescription(`**${result}**`)] });
  }
};
