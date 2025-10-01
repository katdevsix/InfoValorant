const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('match')
        .setDescription('Comandos relacionados a partidas do Valorant')
        .addSubcommand(subcommand =>
            subcommand
                .setName('view')
                .setDescription('Visualiza detalhes de uma partida específica')
                .addStringOption(option =>
                    option.setName('match_id')
                        .setDescription('ID da partida')
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('latest')
                .setDescription('Visualiza a última partida de um jogador')
                .addStringOption(option =>
                    option.setName('player')
                        .setDescription('Nome do jogador (formato: Nome#Tag)')
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option.setName('region')
                        .setDescription('Região do jogador')
                        .setRequired(false)
                        .addChoices(
                            { name: 'Brasil', value: 'br' },
                            { name: 'América do Norte', value: 'na' },
                            { name: 'Europa', value: 'eu' },
                            { name: 'Ásia-Pacífico', value: 'ap' },
                            { name: 'Coreia', value: 'kr' }
                        )
                )
        ),

    async execute(interaction) {
        await interaction.deferReply();

        const subcommand = interaction.options.getSubcommand();

        try {
            if (subcommand === 'view') {
                await this.showMatchDetails(interaction);
            } else if (subcommand === 'latest') {
                await this.showLatestMatch(interaction);
            }

        } catch (error) {
            console.error('Erro ao buscar partida:', error);
            
            const errorEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('❌ Erro')
                .setDescription('Não foi possível buscar informações da partida.')
                .setFooter({ text: 'Verifique se o ID da partida está correto' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },

    async showMatchDetails(interaction) {
        const matchId = interaction.options.getString('match_id');
        
        // Simular dados de uma partida específica
        const matchData = {
            id: matchId,
            map: 'Bind',
            mode: 'Competitive',
            duration: '32:45',
            date: '2 hours ago',
            score: '13-8',
            result: 'Victory',
            players: [
                { name: 'Player1#1234', team: 'Ally', agent: 'Jett', kills: 18, deaths: 12, assists: 6, score: 245 },
                { name: 'Player2#5678', team: 'Ally', agent: 'Sage', kills: 15, deaths: 14, assists: 8, score: 198 },
                { name: 'Player3#9012', team: 'Ally', agent: 'Viper', kills: 12, deaths: 16, assists: 4, score: 156 },
                { name: 'Player4#3456', team: 'Ally', agent: 'Omen', kills: 14, deaths: 15, assists: 7, score: 187 },
                { name: 'Player5#7890', team: 'Ally', agent: 'Reyna', kills: 16, deaths: 13, assists: 5, score: 203 },
                { name: 'Enemy1#1111', team: 'Enemy', agent: 'Phoenix', kills: 17, deaths: 15, assists: 3, score: 189 },
                { name: 'Enemy2#2222', team: 'Enemy', agent: 'Sova', kills: 13, deaths: 14, assists: 9, score: 167 },
                { name: 'Enemy3#3333', team: 'Enemy', agent: 'Cypher', kills: 11, deaths: 16, assists: 6, score: 134 },
                { name: 'Enemy4#4444', team: 'Enemy', agent: 'Breach', kills: 14, deaths: 17, assists: 4, score: 145 },
                { name: 'Enemy5#5555', team: 'Enemy', agent: 'Raze', kills: 15, deaths: 18, assists: 2, score: 142 }
            ]
        };

        const allyPlayers = matchData.players.filter(p => p.team === 'Ally');
        const enemyPlayers = matchData.players.filter(p => p.team === 'Enemy');

        const embed = new EmbedBuilder()
            .setColor(matchData.result === 'Victory' ? '#00ff00' : '#ff0000')
            .setTitle(`🎮 ${matchData.map} - ${matchData.mode}`)
            .setDescription(`**Resultado:** ${matchData.result} (${matchData.score})\n**Duração:** ${matchData.duration}\n**Data:** ${matchData.date}`)
            .addFields(
                {
                    name: '🟢 Seu Time',
                    value: allyPlayers.map(player => 
                        `**${player.name}** (${player.agent})\n${player.kills}/${player.deaths}/${player.assists} - ${player.score}`
                    ).join('\n\n'),
                    inline: true
                },
                {
                    name: '🔴 Time Inimigo',
                    value: enemyPlayers.map(player => 
                        `**${player.name}** (${player.agent})\n${player.kills}/${player.deaths}/${player.assists} - ${player.score}`
                    ).join('\n\n'),
                    inline: true
                }
            )
            .setFooter({ text: `Match ID: ${matchData.id}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },

    async showLatestMatch(interaction) {
        const playerName = interaction.options.getString('player');
        const region = interaction.options.getString('region') || 'br';

        // Simular dados da última partida
        const latestMatch = {
            player: playerName,
            map: 'Haven',
            mode: 'Competitive',
            duration: '28:32',
            date: '3 hours ago',
            score: '11-13',
            result: 'Defeat',
            agent: 'Sage',
            kills: 15,
            deaths: 16,
            assists: 8,
            score: 198,
            headshots: 4,
            firstBloods: 2,
            plants: 1,
            defuses: 0
        };

        const embed = new EmbedBuilder()
            .setColor(latestMatch.result === 'Victory' ? '#00ff00' : '#ff0000')
            .setTitle(`🎮 Última Partida - ${latestMatch.player}`)
            .setDescription(`**${latestMatch.map}** - ${latestMatch.mode}\n**Resultado:** ${latestMatch.result} (${latestMatch.score})`)
            .addFields(
                {
                    name: '📊 Sua Performance',
                    value: `**Agente:** ${latestMatch.agent}\n**K/D/A:** ${latestMatch.kills}/${latestMatch.deaths}/${latestMatch.assists}\n**Score:** ${latestMatch.score}\n**Headshots:** ${latestMatch.headshots}`,
                    inline: true
                },
                {
                    name: '🎯 Estatísticas',
                    value: `**First Bloods:** ${latestMatch.firstBloods}\n**Plants:** ${latestMatch.plants}\n**Defuses:** ${latestMatch.defuses}\n**Duração:** ${latestMatch.duration}`,
                    inline: true
                }
            )
            .setFooter({ text: `Região: ${region.toUpperCase()} • ${latestMatch.date}` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },
};
