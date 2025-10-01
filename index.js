const { Client, GatewayIntentBits, Collection, Events, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Criar cliente do Discord
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Coleção de comandos
client.commands = new Collection();

// Carregar comandos
const commandsPath = path.join(__dirname, 'commands');
if (fs.existsSync(commandsPath)) {
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    
    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = require(filePath);
        
        if ('data' in command && 'execute' in command) {
            client.commands.set(command.data.name, command);
            console.log(`✅ Comando carregado: ${command.data.name}`);
        } else {
            console.log(`⚠️  Comando em ${filePath} está faltando propriedades "data" ou "execute"`);
        }
    }
}

// Evento: Bot pronto
client.once(Events.ClientReady, readyClient => {
    console.log(`🚀 Bot ${readyClient.user.tag} está online!`);
    console.log(`📊 Servindo ${client.guilds.cache.size} servidores`);
});

// Evento: Interação de comando slash
client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) {
        console.error(`❌ Comando ${interaction.commandName} não encontrado`);
        return;
    }

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(`❌ Erro ao executar comando ${interaction.commandName}:`, error);
        
        const errorEmbed = new EmbedBuilder()
            .setColor('#ff0000')
            .setTitle('❌ Erro')
            .setDescription('Ocorreu um erro ao executar o comando. Tente novamente mais tarde.')
            .setTimestamp();

        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
        } else {
            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    }
});

// Evento: Mensagem (para comandos com prefixo)
client.on(Events.MessageCreate, async message => {
    if (message.author.bot) return;
    
    // Comando de ajuda básico
    if (message.content === '!valorant help' || message.content === '!v help') {
        const helpEmbed = new EmbedBuilder()
            .setColor('#ff4655')
            .setTitle('🎮 Valorant Bot - Comandos')
            .setDescription('Bot para mostrar estatísticas do Valorant!')
            .addFields(
                { name: '📊 Comandos Slash', value: 'Use `/` para ver os comandos disponíveis', inline: false },
                { name: '🔗 Links Úteis', value: '[Valorant Tracker](https://tracker.gg/valorant)', inline: true },
                { name: '📈 Estatísticas', value: 'Use `/stats` para ver suas estatísticas', inline: true }
            )
            .setFooter({ text: 'Bot desenvolvido para a comunidade Valorant' })
            .setTimestamp();

        await message.reply({ embeds: [helpEmbed] });
    }
});

// Login do bot
client.login(process.env.DISCORD_TOKEN).catch(error => {
    console.error('❌ Erro ao fazer login:', error);
    process.exit(1);
});

// Tratamento de erros não capturados
process.on('unhandledRejection', error => {
    console.error('❌ Erro não tratado:', error);
});

process.on('uncaughtException', error => {
    console.error('❌ Exceção não capturada:', error);
    process.exit(1);
});
