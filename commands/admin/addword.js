const { isAdmin } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'addword',
  async execute(message, args) {
    if (!isAdmin(message.member)) return message.reply({ embeds: [noPerm()] });
    const word = args[0]?.toLowerCase();
    if (!word) return message.reply({ embeds: [error('Usage', '`+addword <mot>`')] });

    const cfg = load('slowmode');
    if (!cfg[message.guild.id]) cfg[message.guild.id] = {};
    if (!cfg[message.guild.id].bannedWords) cfg[message.guild.id].bannedWords = [];
    if (!cfg[message.guild.id].bannedWords.includes(word)) cfg[message.guild.id].bannedWords.push(word);
    save('slowmode', cfg);

    message.reply({ embeds: [success('Mot banni', `\`${word}\` ajouté à la liste noire de mots.`)] });
  }
};
