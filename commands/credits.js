const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('credits')
        .setDescription('Créditos e agradecimentos do bot'),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#ff4655')
            .setTitle('🙏 Créditos e Agradecimentos')
            .setDescription('Pessoas que tornaram este projeto possível')
            .addFields(
                { 
                    name: '🎮 Inspiração', 
                    value: '[ValoTracker](https://www.valotracker.com/) - O bot mais popular para Valorant\n**45.305 servidores** • **379.254 jogadores**', 
                    inline: false 
                },
                { 
                    name: '👨‍💻 Desenvolvedor Principal', 
                    value: '**@penguindevs** - Criador do ValoTracker\n**@rensora._** - Desenvolvedor\n**@astruze** - Desenvolvedor', 
                    inline: false 
                },
                { 
                    name: '🌍 Tradução', 
                    value: '**@adalie_** (Niels) - Líder da equipe de tradução\n**19 idiomas** • **3200+ palavras** traduzidas', 
                    inline: false 
                },
                { 
                    name: '🔧 APIs Utilizadas', 
                    value: '• **Henrik\'s Unofficial Valorant API**\n• **Riot Games Third Party API**\n• **Valorant API** para assets\n• **LingoHub** para traduções', 
                    inline: false 
                },
                { 
                    name: '💝 Apoiadores', 
                    value: '• **Patreon Supporters** desde 2021\n• **Comunidade ValoTracker**\n• **Contribuidores GitHub**', 
                    inline: false 
                },
                { 
                    name: '⚖️ Disclaimer', 
                    value: 'Este bot não é endossado pela Riot Games e não reflete as opiniões da Riot Games ou de qualquer pessoa oficialmente envolvida na produção ou gerenciamento das propriedades da Riot Games.', 
                    inline: false 
                }
            )
            .setFooter({ text: 'Desenvolvido com ❤️ para a comunidade Valorant' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
