const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

// Carregar todos os comandos
for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    
    if ('data' in command && 'execute' in command) {
        commands.push(command.data.toJSON());
        console.log(`✅ Comando carregado: ${command.data.name}`);
    } else {
        console.log(`⚠️  Comando em ${filePath} está faltando propriedades "data" ou "execute"`);
    }
}

// Configurar REST
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

// Deploy dos comandos
(async () => {
    try {
        console.log(`🔄 Iniciando deploy de ${commands.length} comandos...`);

        // Para comandos globais (demoram até 1 hora para aparecer)
        const data = await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands },
        );

        console.log(`✅ Deploy concluído! ${data.length} comandos registrados globalmente.`);
        console.log('⏰ Comandos globais podem demorar até 1 hora para aparecer em todos os servidores.');

    } catch (error) {
        console.error('❌ Erro no deploy:', error);
    }
})();
