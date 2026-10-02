import {
  normalizePlanType,
  BUSINESS_PREMIUM_CODEX_PLAN_TYPE,
  PRO_CODEX_PLAN_TYPE,
  PRO_LITE_CODEX_PLAN_TYPES,
  PRO_MAX_CODEX_PLAN_TYPES,
} from '@/utils/quota';

/** Codex plan name, shared by the quota card and the ledger row. */
export function getCodexPlanLabel(
  planType: string | null | undefined,
  translate: (key: string) => string
): string | null {
  const normalized = normalizePlanType(planType);
  if (!normalized) return null;
  if (normalized === BUSINESS_PREMIUM_CODEX_PLAN_TYPE) {
    return translate('codex_quota.plan_business_premium');
  }
  if (PRO_MAX_CODEX_PLAN_TYPES.has(normalized)) return translate('codex_quota.plan_promax');
  if (normalized === PRO_CODEX_PLAN_TYPE) return translate('codex_quota.plan_pro');
  if (PRO_LITE_CODEX_PLAN_TYPES.has(normalized)) return translate('codex_quota.plan_prolite');
  if (normalized === 'plus') return translate('codex_quota.plan_plus');
  if (normalized === 'team') return translate('codex_quota.plan_team');
  if (normalized === 'free') return translate('codex_quota.plan_free');
  return planType || normalized;
}
