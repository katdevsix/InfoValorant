const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rank')
        .setDescription('Mostra informações sobre os ranks do Valorant')
        .addStringOption(option =>
            option.setName('rank_name')
                .setDescription('Nome do rank para ver detalhes')
                .setRequired(false)
                .addChoices(
                    { name: 'Iron', value: 'iron' },
                    { name: 'Bronze', value: 'bronze' },
                    { name: 'Silver', value: 'silver' },
                    { name: 'Gold', value: 'gold' },
                    { name: 'Platinum', value: 'platinum' },
                    { name: 'Diamond', value: 'diamond' },
                    { name: 'Ascendant', value: 'ascendant' },
                    { name: 'Immortal', value: 'immortal' },
                    { name: 'Radiant', value: 'radiant' }
                )
        ),

    async execute(interaction) {
        const rankName = interaction.options.getString('rank_name');

        if (rankName) {
            // Mostrar informações específicas de um rank
            const rankInfo = getRankInfo(rankName);
            
            const embed = new EmbedBuilder()
                .setColor(rankInfo.color)
                .setTitle(`🏆 ${rankInfo.name}`)
                .setDescription(rankInfo.description)
                .addFields(
                    { name: '📊 RR Necessário', value: rankInfo.rrRequired, inline: true },
                    { name: '🎯 Dificuldade', value: rankInfo.difficulty, inline: true },
                    { name: '👥 % de Jogadores', value: rankInfo.percentage, inline: true }
                )
                .setThumbnail(rankInfo.image)
                .setFooter({ text: 'Sistema de ranks do Valorant' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } else {
            // Mostrar todos os ranks
            const embed = new EmbedBuilder()
                .setColor('#ff4655')
                .setTitle('🏆 Sistema de Ranks do Valorant')
                .setDescription('Hierarquia completa dos ranks no Valorant')
                .addFields(
                    { 
                        name: '🥉 Ranks Iniciais', 
                        value: '**Iron 1-3**\n**Bronze 1-3**\n**Silver 1-3**', 
                        inline: true 
                    },
                    { 
                        name: '🥈 Ranks Intermediários', 
                        value: '**Gold 1-3**\n**Platinum 1-3**\n**Diamond 1-3**', 
                        inline: true 
                    },
                    { 
                        name: '🥇 Ranks Avançados', 
                        value: '**Ascendant 1-3**\n**Immortal 1-3**\n**Radiant**', 
                        inline: true 
                    }
                )
                .addFields(
                    { 
                        name: '📈 Como Funciona', 
                        value: '• Cada rank tem 3 divisões (exceto Radiant)\n• Você ganha/perde RR baseado na performance\n• Radiant é o rank mais alto possível', 
                        inline: false 
                    }
                )
                .setFooter({ text: 'Use /rank [nome] para ver detalhes de um rank específico' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        }
    },
};

function getRankInfo(rankName) {
    const ranks = {
        iron: {
            name: 'Iron',
            color: '#8B4513',
            description: 'O rank inicial para novos jogadores',
            rrRequired: '0-100 RR',
            difficulty: '⭐ Fácil',
            percentage: '~15% dos jogadores',
            image: 'https://static.wikia.nocookie.net/valorant/images/8/8d/Iron_Rank.png'
        },
        bronze: {
            name: 'Bronze',
            color: '#CD7F32',
            description: 'Segundo rank, ainda para iniciantes',
            rrRequired: '100-200 RR',
            difficulty: '⭐⭐ Fácil',
            percentage: '~20% dos jogadores',
            image: 'https://static.wikia.nocookie.net/valorant/images/8/8d/Bronze_Rank.png'
        },
        silver: {
            name: 'Silver',
            color: '#C0C0C0',
            description: 'Rank intermediário, onde muitos jogadores ficam',
            rrRequired: '200-300 RR',
            difficulty: '⭐⭐⭐ Médio',
            percentage: '~25% dos jogadores',
            image: 'https://static.wikia.nocookie.net/valorant/images/8/8d/Silver_Rank.png'
        },
        gold: {
            name: 'Gold',
            color: '#FFD700',
            description: 'Rank acima da média, requer mais habilidade',
            rrRequired: '300-400 RR',
            difficulty: '⭐⭐⭐⭐ Difícil',
            percentage: '~20% dos jogadores',
            image: 'https://static.wikia.nocookie.net/valorant/images/8/8d/Gold_Rank.png'
        },
        platinum: {
            name: 'Platinum',
            color: '#00FFFF',
            description: 'Rank avançado, apenas jogadores experientes',
            rrRequired: '400-500 RR',
            difficulty: '⭐⭐⭐⭐⭐ Muito Difícil',
            percentage: '~12% dos jogadores',
            image: 'https://static.wikia.nocookie.net/valorant/images/8/8d/Platinum_Rank.png'
        },
        diamond: {
            name: 'Diamond',
            color: '#B9F2FF',
            description: 'Rank de elite, jogadores muito habilidosos',
            rrRequired: '500-600 RR',
            difficulty: '⭐⭐⭐⭐⭐⭐ Extremamente Difícil',
            percentage: '~5% dos jogadores',
            image: 'https://static.wikia.nocookie.net/valorant/images/8/8d/Diamond_Rank.png'
        },
        ascendant: {
            name: 'Ascendant',
            color: '#00FF00',
            description: 'Novo rank adicionado, entre Diamond e Immortal',
            rrRequired: '600-700 RR',
            difficulty: '⭐⭐⭐⭐⭐⭐⭐ Profissional',
            percentage: '~2% dos jogadores',
            image: 'https://static.wikia.nocookie.net/valorant/images/8/8d/Ascendant_Rank.png'
        },
        immortal: {
            name: 'Immortal',
            color: '#FF6B6B',
            description: 'Rank de jogadores profissionais e semi-profissionais',
            rrRequired: '700+ RR',
            difficulty: '⭐⭐⭐⭐⭐⭐⭐⭐ Elite',
            percentage: '~1% dos jogadores',
            image: 'https://static.wikia.nocookie.net/valorant/images/8/8d/Immortal_Rank.png'
        },
        radiant: {
            name: 'Radiant',
            color: '#FFD700',
            description: 'O rank mais alto possível, apenas os melhores do mundo',
            rrRequired: 'Top 500 da região',
            difficulty: '⭐⭐⭐⭐⭐⭐⭐⭐⭐ Lendário',
            percentage: '~0.1% dos jogadores',
            image: 'https://static.wikia.nocookie.net/valorant/images/8/8d/Radiant_Rank.png'
        }
    };

    return ranks[rankName] || ranks.iron;
}
