// Script pour initialiser la base de données locale
// Utilise wrangler d1 execute pour appliquer le schéma SQL

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const sqlFile = path.join(__dirname, '../migrations/0001_initial_schema.sql');
const sqlContent = fs.readFileSync(sqlFile, 'utf-8');

console.log('📦 Initialisation de la base de données D1 locale...\n');

try {
  // Exécute le SQL directement via wrangler
  console.log('📝 Application du schéma SQL...');
  
  // Crée un fichier temporaire avec le SQL
  const tempFile = path.join(__dirname, '../temp_schema.sql');
  fs.writeFileSync(tempFile, sqlContent);
  
  // Exécute via wrangler
  execSync(`wrangler d1 execute immo-ai-db --local --file=${tempFile}`, {
    stdio: 'inherit',
    cwd: path.join(__dirname, '..')
  });
  
  // Supprime le fichier temporaire
  fs.unlinkSync(tempFile);
  
  console.log('\n✅ Base de données initialisée avec succès !');
  console.log('\n💡 Pour démarrer le worker en local:');
  console.log('   npm run dev:worker');
  console.log('\n💡 Pour démarrer le frontend:');
  console.log('   npm run dev');
} catch (error) {
  console.error('\n❌ Erreur lors de l\'initialisation:', error.message);
  process.exit(1);
}

