#!/usr/bin/env node

/**
 * Clerk configuration checker
 * Validates Clerk environment variables and setup
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log("🔐 Checking Clerk configuration...\n");

try {
  const envContent = readFileSync(join(__dirname, '.env'), 'utf8');
  
  // Extract environment variables
  const getEnvValue = (key) => {
    const match = envContent.match(new RegExp(`${key}=(.+)`));
    return match ? match[1].trim() : null;
  };

  const publishableKey = getEnvValue('VITE_CLERK_PUBLISHABLE_KEY');
  const secretKey = getEnvValue('CLERK_SECRET_KEY');
  const signingKey = getEnvValue('CLERK_SIGNING_KEY');

  console.log("📋 Clerk Environment Variables:");
  
  // Check Publishable Key
  if (publishableKey && publishableKey.startsWith('pk_')) {
    console.log("✅ VITE_CLERK_PUBLISHABLE_KEY - Valid format");
    
    // Extract environment
    const env = publishableKey.includes('_test_') ? 'test' : 'live';
    console.log(`   → Environment: ${env}`);
  } else {
    console.log("❌ VITE_CLERK_PUBLISHABLE_KEY - Invalid or missing");
  }

  // Check Secret Key
  if (secretKey && secretKey.startsWith('sk_')) {
    console.log("✅ CLERK_SECRET_KEY - Valid format");
    
    const env = secretKey.includes('_test_') ? 'test' : 'live';
    console.log(`   → Environment: ${env}`);
  } else {
    console.log("❌ CLERK_SECRET_KEY - Invalid or missing");
  }

  // Check Signing Key
  if (signingKey && signingKey !== 'your_clerk_signing_key_here') {
    if (signingKey.startsWith('clerk_signing_key_') || signingKey.length > 20) {
      console.log("✅ CLERK_SIGNING_KEY - Present");
    } else {
      console.log("⚠️  CLERK_SIGNING_KEY - Present but format unclear");
    }
  } else {
    console.log("❌ CLERK_SIGNING_KEY - Missing or placeholder");
    console.log("   📍 How to get it:");
    console.log("   1. Go to https://dashboard.clerk.com/");
    console.log("   2. Select your app → API Keys");
    console.log("   3. Look for 'JWT Templates' section");
    console.log("   4. Copy the 'Signing Key' value");
  }

  console.log("\n🎯 Next Steps:");
  if (signingKey === 'your_clerk_signing_key_here') {
    console.log("1. Get your Clerk signing key from the dashboard");
    console.log("2. Update CLERK_SIGNING_KEY in .env file");
    console.log("3. Run: npm run dev");
  } else {
    console.log("1. Run: npm run dev");
    console.log("2. Test authentication by signing in");
    console.log("3. Check the environment status indicator");
  }

} catch (error) {
  console.log("❌ Could not read .env file");
  console.log("Run: npm run setup");
}
