const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('maps')
        .setDescription('Mostra informações sobre os mapas do Valorant')
        .addStringOption(option =>
            option.setName('map_name')
                .setDescription('Nome do mapa para ver detalhes')
                .setRequired(false)
                .addChoices(
                    { name: 'Bind', value: 'bind' },
                    { name: 'Haven', value: 'haven' },
                    { name: 'Split', value: 'split' },
                    { name: 'Ascent', value: 'ascent' },
                    { name: 'Icebox', value: 'icebox' },
                    { name: 'Breeze', value: 'breeze' },
                    { name: 'Fracture', value: 'fracture' },
                    { name: 'Pearl', value: 'pearl' },
                    { name: 'Lotus', value: 'lotus' },
                    { name: 'Sunset', value: 'sunset' }
                )
        ),

    async execute(interaction) {
        const mapName = interaction.options.getString('map_name');

        if (mapName) {
            // Mostrar informações específicas de um mapa
            const mapInfo = getMapInfo(mapName);
            
            const embed = new EmbedBuilder()
                .setColor(mapInfo.color)
                .setTitle(`🗺️ ${mapInfo.name}`)
                .setDescription(mapInfo.description)
                .addFields(
                    { name: '📍 Localização', value: mapInfo.location, inline: true },
                    { name: '🎯 Tipo', value: mapInfo.type, inline: true },
                    { name: '⚡ Dificuldade', value: mapInfo.difficulty, inline: true }
                )
                .addFields(
                    { name: '🏃 Callouts Principais', value: mapInfo.callouts, inline: false }
                )
                .addFields(
                    { name: '💡 Dicas', value: mapInfo.tips, inline: false }
                )
                .setImage(mapInfo.image)
                .setFooter({ text: 'Mapa do Valorant' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } else {
            // Mostrar todos os mapas
            const embed = new EmbedBuilder()
                .setColor('#ff4655')
                .setTitle('🗺️ Mapas do Valorant')
                .setDescription('Lista completa dos mapas disponíveis no Valorant')
                .addFields(
                    { 
                        name: '🏛️ Mapas Clássicos', 
                        value: '**Bind** - Marrocos\n**Haven** - Butão\n**Split** - Japão', 
                        inline: true 
                    },
                    { 
                        name: '🌍 Mapas Modernos', 
                        value: '**Ascent** - Itália\n**Icebox** - Rússia\n**Breeze** - Bermudas', 
                        inline: true 
                    },
                    { 
                        name: '🆕 Mapas Recentes', 
                        value: '**Fracture** - EUA\n**Pearl** - Portugal\n**Lotus** - Índia\n**Sunset** - EUA', 
                        inline: true 
                    }
                )
                .addFields(
                    { 
                        name: '📊 Informações', 
                        value: '• Cada mapa tem características únicas\n• Estratégias diferentes para cada um\n• Use `/maps [nome]` para detalhes específicos', 
                        inline: false 
                    }
                )
                .setFooter({ text: 'Use /maps [nome] para ver detalhes de um mapa específico' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        }
    },
};

function getMapInfo(mapName) {
    const maps = {
        bind: {
            name: 'Bind',
            color: '#8B4513',
            description: 'Mapa com dois sites e teleportadores únicos',
            location: 'Marrocos',
            type: '2 Sites',
            difficulty: '⭐⭐⭐ Médio',
            callouts: 'A Site, B Site, Hookah, Showers, U-Hall, Garden',
            tips: '• Use os teleportadores para rotações rápidas\n• Controle Hookah para controlar o meio\n• A Site é mais aberto, B Site é mais fechado',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Bind_Loading_Screen.png'
        },
        haven: {
            name: 'Haven',
            color: '#4B0082',
            description: 'Único mapa com três sites (A, B, C)',
            location: 'Butão',
            type: '3 Sites',
            difficulty: '⭐⭐⭐⭐ Difícil',
            callouts: 'A Site, B Site, C Site, Garage, Sewer, Window, Long',
            tips: '• Controle o meio para controlar o mapa\n• Use as janelas para picks\n• Rotação entre sites é crucial',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Haven_Loading_Screen.png'
        },
        split: {
            name: 'Split',
            color: '#32CD32',
            description: 'Mapa vertical com muitas elevações',
            location: 'Japão',
            type: '2 Sites',
            difficulty: '⭐⭐⭐⭐⭐ Muito Difícil',
            callouts: 'A Site, B Site, Mid, Ramp, Heaven, Hell, Vents',
            tips: '• Controle Heaven é crucial\n• Use as elevações a seu favor\n• Mid control é muito importante',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Split_Loading_Screen.png'
        },
        ascent: {
            name: 'Ascent',
            color: '#FFD700',
            description: 'Mapa aberto com muitas opções de rotação',
            location: 'Itália',
            type: '2 Sites',
            difficulty: '⭐⭐⭐ Médio',
            callouts: 'A Site, B Site, Mid, Market, Catwalk, Tree, Wine',
            tips: '• Use as portas para controlar rotações\n• Mid control é essencial\n• Muitas opções de flanqueamento',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Ascent_Loading_Screen.png'
        },
        icebox: {
            name: 'Icebox',
            color: '#87CEEB',
            description: 'Mapa com muitas elevações e cordas',
            location: 'Rússia',
            type: '2 Sites',
            difficulty: '⭐⭐⭐⭐ Difícil',
            callouts: 'A Site, B Site, Mid, Belt, Nest, Kitchen, Yellow',
            tips: '• Use as cordas para rotações\n• Controle as elevações\n• Muitos ângulos verticais',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Icebox_Loading_Screen.png'
        },
        breeze: {
            name: 'Breeze',
            color: '#00CED1',
            description: 'Mapa aberto com longas distâncias',
            location: 'Bermudas',
            type: '2 Sites',
            difficulty: '⭐⭐⭐ Médio',
            callouts: 'A Site, B Site, Mid, Hall, Pyramids, Cave, Bridge',
            tips: '• Use rifles de longa distância\n• Controle Hall é crucial\n• Muitas opções de flanqueamento',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Breeze_Loading_Screen.png'
        },
        fracture: {
            name: 'Fracture',
            color: '#FF6347',
            description: 'Mapa único com spawns em lados opostos',
            location: 'EUA',
            type: '2 Sites',
            difficulty: '⭐⭐⭐⭐⭐ Muito Difícil',
            callouts: 'A Site, B Site, Mid, Arcade, Drop, Dish, Rope',
            tips: '• Controle Dish é crucial\n• Use as cordas para rotações\n• Muitas opções de flanqueamento',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Fracture_Loading_Screen.png'
        },
        pearl: {
            name: 'Pearl',
            color: '#DDA0DD',
            description: 'Mapa subaquático com design único',
            location: 'Portugal',
            type: '2 Sites',
            difficulty: '⭐⭐⭐ Médio',
            callouts: 'A Site, B Site, Mid, Art, B Link, A Link, Connector',
            tips: '• Controle Mid é essencial\n• Use as conexões para rotações\n• Muitas opções de flanqueamento',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Pearl_Loading_Screen.png'
        },
        lotus: {
            name: 'Lotus',
            color: '#90EE90',
            description: 'Mapa com três sites e portas rotativas',
            location: 'Índia',
            type: '3 Sites',
            difficulty: '⭐⭐⭐⭐ Difícil',
            callouts: 'A Site, B Site, C Site, A Link, B Link, C Link, Rubble',
            tips: '• Use as portas rotativas estrategicamente\n• Controle os links entre sites\n• Muitas opções de rotação',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Lotus_Loading_Screen.png'
        },
        sunset: {
            name: 'Sunset',
            color: '#FF8C00',
            description: 'Mapa urbano com design moderno',
            location: 'EUA',
            type: '2 Sites',
            difficulty: '⭐⭐⭐ Médio',
            callouts: 'A Site, B Site, Mid, Market, Courtyard, Alley, Window',
            tips: '• Controle Mid é crucial\n• Use as janelas para picks\n• Muitas opções de flanqueamento',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Sunset_Loading_Screen.png'
        }
    };

    return maps[mapName] || maps.bind;
}
