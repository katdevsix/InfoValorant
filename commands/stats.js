const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const axios = require('axios');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('stats')
        .setDescription('Mostra estatísticas de um jogador do Valorant')
        .addSubcommand(subcommand =>
            subcommand
                .setName('general')
                .setDescription('Estatísticas gerais do jogador')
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
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('agents')
                .setDescription('Estatísticas de agentes do jogador')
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
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('weapons')
                .setDescription('Estatísticas de armas do jogador')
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
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('maps')
                .setDescription('Estatísticas de mapas do jogador')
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
        const playerName = interaction.options.getString('player');
        const region = interaction.options.getString('region') || 'br';

        try {
            if (subcommand === 'general') {
                await this.showGeneralStats(interaction, playerName, region);
            } else if (subcommand === 'agents') {
                await this.showAgentStats(interaction, playerName, region);
            } else if (subcommand === 'weapons') {
                await this.showWeaponStats(interaction, playerName, region);
            } else if (subcommand === 'maps') {
                await this.showMapStats(interaction, playerName, region);
            }

        } catch (error) {
            console.error('Erro ao buscar estatísticas:', error);
            
            const errorEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('❌ Erro')
                .setDescription('Não foi possível buscar as estatísticas do jogador. Verifique se o nome está correto.')
                .setFooter({ text: 'Formato: Nome#Tag' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },

    async showGeneralStats(interaction, playerName, region) {
        // Simular dados de estatísticas gerais (inspirado no ValoTracker)
        const mockStats = {
            name: playerName,
            rank: 'Platinum 1',
            rr: 45,
            peakedRank: 'Platinum 3',
            level: 156,
            wins: 45,
            losses: 32,
            winRate: 58.4,
            avgScore: 185.6,
            headshotPercentage: 23.4,
            kd: 1.2,
            totalGames: 77,
            lifetimePlaytime: 234,
            lastPlayed: '18 hours ago',
            recentMatches: [
                { map: 'Bind', result: 'Victory', score: '13-8', kda: '18/12/6' },
                { map: 'Haven', result: 'Defeat', score: '11-13', kda: '15/16/4' },
                { map: 'Split', result: 'Victory', score: '13-6', kda: '22/8/9' }
            ]
        };

        const embed = new EmbedBuilder()
            .setColor('#ff4655')
            .setTitle(`🎮 Estatísticas Gerais - ${mockStats.name}`)
            .setDescription(`**Rank:** ${mockStats.rank} (${mockStats.rr} RR)\n**Peaked:** ${mockStats.peakedRank}\n**Level:** ${mockStats.level}`)
            .addFields(
                { 
                    name: '📊 Estatísticas Competitivas', 
                    value: `**W/L:** ${mockStats.wins}W/${mockStats.losses}L\n**Win Rate:** ${mockStats.winRate}%\n**K/D:** ${mockStats.kd}\n**HS%:** ${mockStats.headshotPercentage}%\n**Total Games:** ${mockStats.totalGames}`, 
                    inline: true 
                },
                { 
                    name: '⏱️ Tempo de Jogo', 
                    value: `**Lifetime:** ${mockStats.lifetimePlaytime}h\n**Last Played:** ${mockStats.lastPlayed}\n**Avg Score:** ${mockStats.avgScore}`, 
                    inline: true 
                },
                { 
                    name: '🎯 Partidas Recentes', 
                    value: mockStats.recentMatches.map(match => 
                        `**${match.map}** - ${match.result}\n${match.score} (${match.kda})`
                    ).join('\n\n'), 
                    inline: false 
                }
            )
            .setThumbnail('https://static.wikia.nocookie.net/valorant/images/8/8d/Platinum_Rank.png')
            .setFooter({ text: `Região: ${region.toUpperCase()} • Dados baseados em ${mockStats.totalGames} partidas` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },

    async showAgentStats(interaction, playerName, region) {
        const mockAgentStats = {
            name: playerName,
            topAgents: [
                { name: 'Viper', playtime: '45%', wins: 12, losses: 8, kd: 1.3 },
                { name: 'Sage', playtime: '30%', wins: 8, losses: 5, kd: 1.1 },
                { name: 'Jett', playtime: '25%', wins: 6, losses: 4, kd: 1.4 }
            ]
        };

        const embed = new EmbedBuilder()
            .setColor('#32CD32')
            .setTitle(`🎭 Estatísticas de Agentes - ${mockAgentStats.name}`)
            .setDescription('Agentes mais jogados nas últimas partidas')
            .addFields(
                mockAgentStats.topAgents.map(agent => ({
                    name: `🎭 ${agent.name}`,
                    value: `**Playtime:** ${agent.playtime}\n**W/L:** ${agent.wins}W/${agent.losses}L\n**K/D:** ${agent.kd}`,
                    inline: true
                }))
            )
            .setFooter({ text: `Região: ${region.toUpperCase()} • Baseado nas últimas 20 partidas` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },

    async showWeaponStats(interaction, playerName, region) {
        const mockWeaponStats = {
            name: playerName,
            topWeapons: [
                { name: 'Phantom', bought: '35%', kills: 45, headshots: 12 },
                { name: 'Vandal', bought: '30%', kills: 38, headshots: 15 },
                { name: 'Operator', bought: '15%', kills: 22, headshots: 18 }
            ]
        };

        const embed = new EmbedBuilder()
            .setColor('#FFD700')
            .setTitle(`🔫 Estatísticas de Armas - ${mockWeaponStats.name}`)
            .setDescription('Armas mais compradas e utilizadas')
            .addFields(
                mockWeaponStats.topWeapons.map(weapon => ({
                    name: `🔫 ${weapon.name}`,
                    value: `**Bought:** ${weapon.bought}\n**Kills:** ${weapon.kills}\n**Headshots:** ${weapon.headshots}`,
                    inline: true
                }))
            )
            .setFooter({ text: `Região: ${region.toUpperCase()} • Baseado nas últimas 20 partidas` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },

    async showMapStats(interaction, playerName, region) {
        const mockMapStats = {
            name: playerName,
            topMaps: [
                { name: 'Sunset', playtime: '25%', wins: 8, losses: 3, winRate: 72.7 },
                { name: 'Bind', playtime: '20%', wins: 5, losses: 4, winRate: 55.6 },
                { name: 'Haven', playtime: '18%', wins: 4, losses: 5, winRate: 44.4 }
            ]
        };

        const embed = new EmbedBuilder()
            .setColor('#8B4513')
            .setTitle(`🗺️ Estatísticas de Mapas - ${mockMapStats.name}`)
            .setDescription('Mapas mais jogados e performance')
            .addFields(
                mockMapStats.topMaps.map(map => ({
                    name: `🗺️ ${map.name}`,
                    value: `**Playtime:** ${map.playtime}\n**W/L:** ${map.wins}W/${map.losses}L\n**Win Rate:** ${map.winRate}%`,
                    inline: true
                }))
            )
            .setFooter({ text: `Região: ${region.toUpperCase()} • Baseado nas últimas 20 partidas` })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },
};
