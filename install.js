const fs = require('fs');
const path = require('path');

console.log('🎮 Valorant Discord Bot - Instalação');
console.log('=====================================\n');

// Verificar se o Node.js está instalado
const nodeVersion = process.version;
console.log(`✅ Node.js ${nodeVersion} detectado`);

// Verificar se o package.json existe
if (!fs.existsSync('package.json')) {
    console.log('❌ package.json não encontrado!');
    process.exit(1);
}

// Verificar se o .env existe
if (!fs.existsSync('.env')) {
    if (fs.existsSync('env.example')) {
        fs.copyFileSync('env.example', '.env');
        console.log('✅ Arquivo .env criado a partir do env.example');
        console.log('⚠️  Lembre-se de configurar suas credenciais no arquivo .env');
    } else {
        console.log('⚠️  Arquivo .env não encontrado. Crie um arquivo .env com suas credenciais.');
    }
} else {
    console.log('✅ Arquivo .env encontrado');
}

// Verificar se as dependências estão instaladas
if (!fs.existsSync('node_modules')) {
    console.log('📦 Instalando dependências...');
    console.log('Execute: npm install');
} else {
    console.log('✅ Dependências já instaladas');
}

console.log('\n📋 Próximos passos:');
console.log('1. Configure suas credenciais no arquivo .env');
console.log('2. Execute: npm install (se ainda não executou)');
console.log('3. Execute: node deploy-commands.js (para registrar comandos)');
console.log('4. Execute: npm start (para iniciar o bot)');
console.log('\n🎯 Comandos disponíveis:');
console.log('- /stats [player] - Estatísticas de jogador');
console.log('- /rank [rank] - Informações de rank');
console.log('- /maps [map] - Informações de mapas');
console.log('- /agents [agent] - Informações de agentes');
console.log('\n📚 Consulte o README.md para mais informações!');
