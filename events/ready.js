module.exports = {
  name:  'ready',
  once:  true,
  async execute(client) {
    console.log(`✅ Bot connecté en tant que ${client.user.tag}`);
    client.user.setActivity('+help | Modération', { type: 3 });
  }
};
