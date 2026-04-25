const { EmbedBuilder } = require('discord.js');
const { COLOR } = require('../../config');

const REPONSES = [
  '✅ Oui, absolument.', '✅ C\'est certain.', '✅ Sans aucun doute.',
  '✅ Oui, définitivement.', '✅ Tu peux compter là-dessus.',
  '❓ Réponse floue, réessaie.', '❓ Demande plus tard.', '❓ Difficile à dire.',
  '❌ Non, pas vraiment.', '❌ Mes sources disent non.', '❌ Les perspectives ne sont pas bonnes.',
  '❌ Très improbable.', '❌ N\'y compte pas.',
];

module.exports = {
  name: '8ball',
  async execute(message, args) {
    const q = args.join(' ');
    if (!q) return message.reply({ embeds: [{ color: COLOR.ERROR, description: '❌ Posez une question.' }] });
    const rep = REPONSES[Math.floor(Math.random() * REPONSES.length)];
    message.reply({ embeds: [new EmbedBuilder().setColor(COLOR.DEFAULT).setTitle('🎱 8-Ball')
      .addFields({ name: '❓ Question', value: q }, { name: '🎱 Réponse', value: rep })] });
  }
};
