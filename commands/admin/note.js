const { isAdmin, isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');
const { load, save } = require('../../data/db');
const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

module.exports = {
  name: 'note',
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const target = message.mentions.members.first() || await message.guild.members.fetch(args[0]).catch(() => null);
    if (!target) return message.reply({ embeds: [error('Erreur', 'Membre introuvable.')] });
    const text = args.slice(1).join(' ');
    if (!text) return message.reply({ embeds: [error('Erreur', 'Fournissez un texte de note.')] });
    const notes = load('notes');
    if (!notes[message.guild.id]) notes[message.guild.id] = {};
    if (!notes[message.guild.id][target.id]) notes[message.guild.id][target.id] = [];
    notes[message.guild.id][target.id].push({ text, by: message.author.tag, at: new Date().toISOString() });
    save('notes', notes);
    message.reply({ embeds: [success('Note ajoutée', `Note ajoutée sur **${target.user.tag}**.`)] });
  }
};
