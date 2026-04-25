const { logJoin } = require('../utils/logger');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    logJoin(member.guild, member);
  }
};
