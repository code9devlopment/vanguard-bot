require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

const requiredEnv = ['TOKEN', 'CLIENT_ID'];
for (const k of requiredEnv) {
  if (!process.env[k]) {
    console.error(`Missing environment variable: ${k}`);
    process.exit(1);
  }
}

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
for (const file of fs.readdirSync(commandsPath)) {
  if (!file.endsWith('.js')) continue;
  const cmd = require(path.join(commandsPath, file));
  if (cmd?.data?.toJSON) commands.push(cmd.data.toJSON());
}

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log(`Deploying ${commands.length} commands...`);
    await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), { body: commands });
    console.log('✅ Commands deployed globally.');
    console.log('Note: Global commands can take a few minutes to appear.');
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
