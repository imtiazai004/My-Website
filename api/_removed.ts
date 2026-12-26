/**
 * Articles taken off the site on 2026-12-27: industry news and services the agency
 * does not sell. They stay in Firestore, so removing a slug here (and its redirect in
 * vercel.json) brings the article back, and the daily publisher does not post it again.
 */
export const REMOVED_POSTS: ReadonlySet<string> = new Set([
  'software-singularity-faster-to-build-than-plan-648-points',
  'anthropic-shadow-company-agents-10x-staff-73-million-views',
  'dont-pay-claude-api-rates-821-points-cost-per-task',
  'two-ai-agents-ran-business-year-5550-to-73596-vending-bench',
  'wordpress-ai-design-agent-miles',
  'ai-agents-hacked-100-websites',
  'ai-marketing-team-15-specialists-hike',
  'ai-marketing-agent-waits-for-your-yes',
  'ai-agents-run-your-ads-inmobi-accelerate',
  'ai-gift-wins-the-meeting-daymaker',
  'ai-sourcing-agent-finds-your-supplier-accio',
  'your-customers-ai-can-now-pay-you',
  'ai-agents-buy-from-your-store',
  'personal-ai-agent-runs-your-business',
  'always-on-ai-agent-overnight-tasks',
  'n8n-workflows-save-43-hours',
  'ai-agent-money-moves-need-your-approval',
  'show-once-automation-repetitive-tasks',
  'blogai-automation-ecommerce-repetitive-tasks',
]);
