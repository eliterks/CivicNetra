#!/usr/bin/env node

/**
 * Environment validation script for CivicNetra project
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log("🔍 Validating CivicNetra environment setup...\n");

// Check if .env file exists
let envExists = false;
let envContent = '';

try {
  envContent = readFileSync(join(__dirname, '.env'), 'utf8');
  envExists = true;
  console.log("✅ .env file found");
} catch (error) {
  console.log("❌ .env file not found");
}

if (envExists) {
  const requiredVars = [
    'VITE_CLERK_PUBLISHABLE_KEY',
    'CLERK_SECRET_KEY', 
    'VITE_CONVEX_URL'
  ];

  console.log("\n📋 Checking required environment variables:");
  
  requiredVars.forEach(varName => {
    const hasVar = envContent.includes(varName);
    const hasValue = envContent.includes(`${varName}=`) && 
                     !envContent.includes(`${varName}=your_`) &&
                     !envContent.includes(`${varName}=`);
    
    if (hasVar && hasValue) {
      console.log(`✅ ${varName} - configured`);
    } else if (hasVar) {
      console.log(`⚠️  ${varName} - present but needs value`);
    } else {
      console.log(`❌ ${varName} - missing`);
    }
  });
}

console.log("\n🔧 Next steps if variables are missing:");
console.log("1. Run: npm run setup");
console.log("2. Update .env with your actual API keys");
console.log("3. Run: npm run convex:dev");
console.log("4. Run: npm run dev");

console.log("\n🎯 Once configured, test with: npm run dev");
