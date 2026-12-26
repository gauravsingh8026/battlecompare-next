import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Default caching. Add an R2 incremental cache binding later if you need
// durable Next.js ISR cache across isolates.
export default defineCloudflareConfig();
