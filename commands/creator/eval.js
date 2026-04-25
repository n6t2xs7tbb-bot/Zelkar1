const { isCreator } = require('../../utils/permissions');
const { noPerm }    = require('../../utils/embeds');
const { inspect }   = require('util');

module.exports = {
  name: 'eval',
  async execute(message, args, client) {
    if (!isCreator(message.author.id)) return message.reply({ embeds: [noPerm()] });
    const code = args.join(' ');
    if (!code) return message.reply({ embeds: [{ color: 0xED4245, description: '❌ Fournissez du code à évaluer.' }] });

    try {
      let result = eval(code);
      if (result instanceof Promise) result = await result;
      const output = inspect(result, { depth: 1 }).slice(0, 1900);
      message.reply({ embeds: [{ color: 0x57F287, title: '✅ Eval', description: `\`\`\`js\n${output}\n\`\`\`` }] });
    } catch (e) {
      message.reply({ embeds: [{ color: 0xED4245, title: '❌ Erreur Eval', description: `\`\`\`js\n${e.message}\n\`\`\`` }] });
    }
  }
};
