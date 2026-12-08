const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const envFile = path.join(projectRoot, '.env');
const outputFile = path.join(projectRoot, 'firebase-config.js');

const envFromFile = {};

if (fs.existsSync(envFile)) {
  const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);

  for (const line of lines) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) {
      continue;
    }

    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, '').trim();
    }

    envFromFile[match[1]] = value;
  }
}

const configVariables = {
  apiKey: 'FIREBASE_API_KEY',
  authDomain: 'FIREBASE_AUTH_DOMAIN',
  projectId: 'FIREBASE_PROJECT_ID',
  storageBucket: 'FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'FIREBASE_MESSAGING_SENDER_ID',
  appId: 'FIREBASE_APP_ID'
};

const config = {};
const missingVariables = [];

for (const [configKey, envName] of Object.entries(configVariables)) {
  const value = process.env[envName] || envFromFile[envName];
  if (!value) {
    missingVariables.push(envName);
  } else {
    config[configKey] = value;
  }
}

if (missingVariables.length > 0) {
  console.error(`Faltan variables de Firebase: ${missingVariables.join(', ')}`);
  console.error('Copia .env.example a .env y completa los valores requeridos.');
  process.exit(1);
}

fs.writeFileSync(
  outputFile,
  `window.firebaseConfig = ${JSON.stringify(config, null, 2)};\n`,
  'utf8'
);

console.log('Configuración de Firebase generada en firebase-config.js');
