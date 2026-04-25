const { isMod } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');

module.exports = {
  name: 'purge',
  aliases: ['clear'],
  async execute(message, args) {
    if (!isMod(message.member)) return message.reply({ embeds: [noPerm()] });
    const amount = parseInt(args[0]);
    if (isNaN(amount) || amount < 1 || amount > 100)
      return message.reply({ embeds: [error('Erreur', 'Nombre entre 1 et 100.')] });

    await message.delete().catch(() => {});
    const target = message.mentions.members.first();

    let messages;
    if (target) {
      const fetched = await message.channel.messages.fetch({ limit: 100 });
      messages = fetched.filter(m => m.author.id === target.id).first(amount);
      await message.channel.bulkDelete(messages, true);
    } else {
      messages = await message.channel.bulkDelete(amount, true);
    }

    const reply = await message.channel.send({ embeds: [success('Purge', `🗑️ **${messages.size || messages.length}** messages supprimés.`)] });
    setTimeout(() => reply.delete().catch(() => {}), 4000);
  }
};
