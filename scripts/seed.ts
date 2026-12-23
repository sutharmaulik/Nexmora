/**
 * Seed script - run after configuring Firebase Admin or use Firebase Console manually.
 * For local seeding, add items via Admin Panel after first login.
 *
 * Usage: npm run seed (requires .env.local with Firebase config)
 *
 * This script documents the default data structure. Use Admin Panel to populate data.
 */

import { DEFAULT_SERVICES } from "../utils/types";

console.log("Nexmora Engineering - Seed Guide");
console.log("================================");
console.log("\n1. Create Firebase project at https://console.firebase.google.com");
console.log("2. Enable Authentication (Email/Password)");
console.log("3. Create admin user in Authentication > Users");
console.log("4. Enable Firestore Database");
console.log("5. Enable Storage");
console.log("6. Deploy firestore.rules and storage.rules");
console.log("7. Copy .env.example to .env.local with your Firebase config");
console.log("8. Run: npm run dev");
console.log("9. Login at /admin/login");
console.log("10. Add content via Admin Dashboard\n");
console.log("Default services to add:");
DEFAULT_SERVICES.forEach((s, i) => console.log(`  ${i + 1}. ${s}`));
