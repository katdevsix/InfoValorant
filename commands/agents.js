const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('agents')
        .setDescription('Mostra informações sobre os agentes do Valorant')
        .addStringOption(option =>
            option.setName('agent_name')
                .setDescription('Nome do agente para ver detalhes')
                .setRequired(false)
                .addChoices(
                    { name: 'Jett', value: 'jett' },
                    { name: 'Phoenix', value: 'phoenix' },
                    { name: 'Sage', value: 'sage' },
                    { name: 'Sova', value: 'sova' },
                    { name: 'Viper', value: 'viper' },
                    { name: 'Cypher', value: 'cypher' },
                    { name: 'Reyna', value: 'reyna' },
                    { name: 'Killjoy', value: 'killjoy' },
                    { name: 'Breach', value: 'breach' },
                    { name: 'Omen', value: 'omen' },
                    { name: 'Raze', value: 'raze' },
                    { name: 'Skye', value: 'skye' },
                    { name: 'Yoru', value: 'yoru' },
                    { name: 'Astra', value: 'astra' },
                    { name: 'KAY/O', value: 'kayo' },
                    { name: 'Chamber', value: 'chamber' },
                    { name: 'Neon', value: 'neon' },
                    { name: 'Fade', value: 'fade' },
                    { name: 'Harbor', value: 'harbor' },
                    { name: 'Gekko', value: 'gekko' },
                    { name: 'Deadlock', value: 'deadlock' },
                    { name: 'Iso', value: 'iso' },
                    { name: 'Clove', value: 'clove' }
                )
        ),

    async execute(interaction) {
        const agentName = interaction.options.getString('agent_name');

        if (agentName) {
            // Mostrar informações específicas de um agente
            const agentInfo = getAgentInfo(agentName);
            
            const embed = new EmbedBuilder()
                .setColor(agentInfo.color)
                .setTitle(`🎭 ${agentInfo.name}`)
                .setDescription(agentInfo.description)
                .addFields(
                    { name: '🎯 Função', value: agentInfo.role, inline: true },
                    { name: '🌍 Origem', value: agentInfo.origin, inline: true },
                    { name: '⚡ Dificuldade', value: agentInfo.difficulty, inline: true }
                )
                .addFields(
                    { name: '🔫 Habilidades', value: agentInfo.abilities, inline: false }
                )
                .addFields(
                    { name: '💡 Dicas', value: agentInfo.tips, inline: false }
                )
                .setThumbnail(agentInfo.image)
                .setFooter({ text: `Agente ${agentInfo.role} do Valorant` })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } else {
            // Mostrar todos os agentes por função
            const embed = new EmbedBuilder()
                .setColor('#ff4655')
                .setTitle('🎭 Agentes do Valorant')
                .setDescription('Lista completa dos agentes disponíveis no Valorant')
                .addFields(
                    { 
                        name: '⚔️ Duelistas', 
                        value: '**Jett** - Mobilidade\n**Phoenix** - Auto-sustentação\n**Reyna** - Fragação\n**Raze** - Dano\n**Yoru** - Flanqueamento\n**Neon** - Velocidade', 
                        inline: true 
                    },
                    { 
                        name: '🛡️ Controladores', 
                        value: '**Viper** - Veneno\n**Omen** - Teleporte\n**Astra** - Cosmologia\n**Harbor** - Água\n**Clove** - Revive', 
                        inline: true 
                    },
                    { 
                        name: '🔍 Iniciadores', 
                        value: '**Sova** - Reconhecimento\n**Breach** - Controle\n**Skye** - Suporte\n**KAY/O** - Anti-habilidades\n**Fade** - Terror\n**Gekko** - Criaturas', 
                        inline: true 
                    }
                )
                .addFields(
                    { 
                        name: '🛠️ Sentinela', 
                        value: '**Sage** - Suporte\n**Cypher** - Informação\n**Killjoy** - Defesa\n**Chamber** - Teleporte\n**Deadlock** - Contenção\n**Iso** - Dimensões', 
                        inline: false 
                    }
                )
                .addFields(
                    { 
                        name: '📊 Informações', 
                        value: '• Cada agente tem 4 habilidades únicas\n• Funções diferentes para diferentes estilos\n• Use `/agents [nome]` para detalhes específicos', 
                        inline: false 
                    }
                )
                .setFooter({ text: 'Use /agents [nome] para ver detalhes de um agente específico' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        }
    },
};

function getAgentInfo(agentName) {
    const agents = {
        jett: {
            name: 'Jett',
            color: '#87CEEB',
            description: 'Agente de mobilidade com foco em entrada e saída rápida',
            role: 'Duelista',
            origin: 'Coreia do Sul',
            difficulty: '⭐⭐⭐ Médio',
            abilities: '**Q - Updraft** - Impulso vertical\n**E - Cloudburst** - Fumaça\n**C - Updraft** - Impulso vertical\n**X - Blade Storm** - Facas precisas',
            tips: '• Use Updraft para pegar ângulos altos\n• Cloudburst para cobertura\n• Blade Storm é letal em curta distância',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Jett_Artwork.png'
        },
        phoenix: {
            name: 'Phoenix',
            color: '#FF4500',
            description: 'Agente de auto-sustentação com foco em agressividade',
            role: 'Duelista',
            origin: 'Reino Unido',
            difficulty: '⭐⭐ Fácil',
            abilities: '**Q - Blaze** - Parede de fogo\n**E - Curveball** - Flash\n**C - Hot Hands** - Granada de fogo\n**X - Run It Back** - Revive automático',
            tips: '• Use Blaze para dividir o mapa\n• Curveball para flashes\n• Run It Back para entradas agressivas',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Phoenix_Artwork.png'
        },
        sage: {
            name: 'Sage',
            color: '#90EE90',
            description: 'Agente de suporte com foco em cura e controle',
            role: 'Sentinela',
            origin: 'China',
            difficulty: '⭐⭐ Fácil',
            abilities: '**Q - Slow Orb** - Granada de gelo\n**E - Healing Orb** - Cura\n**C - Barrier Orb** - Parede de gelo\n**X - Resurrection** - Revive aliado',
            tips: '• Use Slow Orb para controlar rotas\n• Healing Orb para curar aliados\n• Resurrection para reviver jogadores importantes',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Sage_Artwork.png'
        },
        sova: {
            name: 'Sova',
            color: '#8B4513',
            description: 'Agente de reconhecimento com foco em informação',
            role: 'Iniciador',
            origin: 'Rússia',
            difficulty: '⭐⭐⭐⭐ Difícil',
            abilities: '**Q - Shock Bolt** - Flecha elétrica\n**E - Recon Bolt** - Flecha de reconhecimento\n**C - Owl Drone** - Drone\n**X - Hunter\'s Fury** - Flechas de energia',
            tips: '• Use Recon Bolt para revelar inimigos\n• Owl Drone para scouting\n• Hunter\'s Fury através de paredes',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Sova_Artwork.png'
        },
        viper: {
            name: 'Viper',
            color: '#32CD32',
            description: 'Agente de controle com foco em veneno e área',
            role: 'Controlador',
            origin: 'EUA',
            difficulty: '⭐⭐⭐⭐⭐ Muito Difícil',
            abilities: '**Q - Poison Cloud** - Nuvem de veneno\n**E - Toxic Screen** - Parede de veneno\n**C - Snake Bite** - Granada de veneno\n**X - Viper\'s Pit** - Névoa tóxica',
            tips: '• Use Poison Cloud para controlar áreas\n• Toxic Screen para dividir o mapa\n• Viper\'s Pit para controle total',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Viper_Artwork.png'
        },
        cypher: {
            name: 'Cypher',
            color: '#FFD700',
            description: 'Agente de informação com foco em vigilância',
            role: 'Sentinela',
            origin: 'Marrocos',
            difficulty: '⭐⭐⭐⭐ Difícil',
            abilities: '**Q - Cyber Cage** - Jaula cibernética\n**E - Spycam** - Câmera\n**C - Trapwire** - Armadilha\n**X - Neural Theft** - Roubo de informação',
            tips: '• Use Spycam para vigilância\n• Trapwire para detectar inimigos\n• Neural Theft para revelar todos os inimigos',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Cypher_Artwork.png'
        },
        reyna: {
            name: 'Reyna',
            color: '#8B008B',
            description: 'Agente de fragação com foco em eliminações',
            role: 'Duelista',
            origin: 'México',
            difficulty: '⭐⭐⭐ Médio',
            abilities: '**Q - Devour** - Consumir alma\n**E - Dismiss** - Desaparecer\n**C - Leer** - Cegar inimigos\n**X - Empress** - Modo berserker',
            tips: '• Use Devour para curar após eliminação\n• Dismiss para escapar\n• Empress para modo agressivo',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Reyna_Artwork.png'
        },
        killjoy: {
            name: 'Killjoy',
            color: '#FFD700',
            description: 'Agente de defesa com foco em dispositivos',
            role: 'Sentinela',
            origin: 'Alemanha',
            difficulty: '⭐⭐⭐ Médio',
            abilities: '**Q - Alarmbot** - Bot de alarme\n**E - Turret** - Torre\n**C - Nanoswarm** - Enxame de nanobots\n**X - Lockdown** - Bloqueio de área',
            tips: '• Use Turret para defesa\n• Alarmbot para detectar inimigos\n• Lockdown para controlar área',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Killjoy_Artwork.png'
        },
        breach: {
            name: 'Breach',
            color: '#FF6347',
            description: 'Agente de controle com foco em stuns',
            role: 'Iniciador',
            origin: 'Suécia',
            difficulty: '⭐⭐⭐ Médio',
            abilities: '**Q - Flashpoint** - Flash\n**E - Fault Line** - Terremoto\n**C - Aftershock** - Explosão\n**X - Rolling Thunder** - Terremoto massivo',
            tips: '• Use Fault Line para stun\n• Flashpoint para flashes\n• Rolling Thunder para controle total',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Breach_Artwork.png'
        },
        omen: {
            name: 'Omen',
            color: '#4B0082',
            description: 'Agente de controle com foco em teleporte',
            role: 'Controlador',
            origin: 'Desconhecida',
            difficulty: '⭐⭐⭐⭐ Difícil',
            abilities: '**Q - Paranoia** - Cegar inimigos\n**E - Dark Cover** - Fumaça\n**C - Shrouded Step** - Teleporte curto\n**X - From the Shadows** - Teleporte global',
            tips: '• Use Dark Cover para cobertura\n• Shrouded Step para flanqueamento\n• From the Shadows para rotações',
            image: 'https://static.wikia.nocookie.net/valorant/images/1/1b/Omen_Artwork.png'
        }
    };

    return agents[agentName] || agents.jett;
}
