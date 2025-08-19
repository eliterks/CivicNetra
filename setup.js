#!/usr/bin/env node

/**
 * Setup script for CivicNetra project
 * This script helps initialize Clerk and Convex configurations
 */

console.log("🚀 Setting up CivicNetra project...\n");

console.log("📋 Environment Setup Checklist:");
console.log("1. ✅ Created .env file with required variables");
console.log("2. ✅ Created .env.example for reference");
console.log("3. ✅ Updated .gitignore to exclude .env files");
console.log("4. ✅ Installed Convex CLI globally");

console.log("\n🔧 Next Steps:");
console.log("1. 📝 Update your .env file with actual values:");
console.log("   - Get Clerk keys from: https://dashboard.clerk.com/");
console.log("   - Get Convex URL from: https://dashboard.convex.dev/");

console.log("\n2. 🔐 Clerk Setup:");
console.log("   - Create a new application in Clerk Dashboard");
console.log("   - Copy the Publishable Key to VITE_CLERK_PUBLISHABLE_KEY");
console.log("   - Copy the Secret Key to CLERK_SECRET_KEY");
console.log("   - Generate JWT signing key for CLERK_SIGNING_KEY");

console.log("\n3. 🗄️ Convex Setup:");
console.log("   - Run: npx convex dev");
console.log("   - Follow the prompts to create/link a Convex project");
console.log("   - Copy the deployment URL to VITE_CONVEX_URL");

console.log("\n4. 🎯 Test the setup:");
console.log("   - Run: npm run dev");
console.log("   - Open http://localhost:5173");
console.log("   - Check that authentication and database work");

console.log("\n📚 Additional Resources:");
console.log("   - Clerk Docs: https://clerk.com/docs");
console.log("   - Convex Docs: https://docs.convex.dev");
console.log("   - Project Docs: https://tempolabsinc.mintlify.app/ViteClerkConvexStripe");

console.log("\n✨ Happy coding!");
