const { ActivityType } = require('discord.js');
const { isCreator } = require('../../utils/permissions');
const { success, error, noPerm } = require('../../utils/embeds');

const TYPES = {
  playing:   ActivityType.Playing,
  watching:  ActivityType.Watching,
  listening: ActivityType.Listening,
  competing: ActivityType.Competing,
};

module.exports = {
  name: 'botstatus',
  async execute(message, args, client) {
    if (!isCreator(message.author.id)) return message.reply({ embeds: [noPerm()] });
    const type = args[0]?.toLowerCase();
    const text  = args.slice(1).join(' ');
    if (!TYPES[type] || !text)
      return message.reply({ embeds: [error('Usage', '`+botstatus <playing/watching/listening/competing> <texte>`')] });

    client.user.setActivity(text, { type: TYPES[type] });
    message.reply({ embeds: [success('Statut mis à jour', `**${type}** ${text}`)] });
  }
};
