import donnees from "./plan.json";

// Le plan de coupe : la liste des morceaux de rushes gardés, dans l'ordre du montage.
// Il s'écrit dans plan.json (`npm run decouper` en propose un, à corriger ensuite).
export type Plan = {
  readonly rush: string; // nom du rush, sans extension : public/rushes/<rush>.mp4
  readonly debut: number; // en secondes, dans le rush
  readonly fin: number; // en secondes, dans le rush
  readonly zoom?: number; // 1 = cadre d'origine, 1.15 = rapproché (pour varier les plans)
  readonly texte?: string; // ce qui est dit dans le plan (aide à relire, sans effet)
};

export const FPS = 30;

export const plans = (donnees as { plans: Plan[] }).plans;

export const imagesDuPlan = (plan: Plan) =>
  Math.max(1, Math.round((plan.fin - plan.debut) * FPS));

// Image du montage où commence le plan numéro `index` (0 = le premier).
export const debutDuPlan = (index: number) =>
  plans.slice(0, index).reduce((total, plan) => total + imagesDuPlan(plan), 0);

export const dureeMontage = Math.max(1, debutDuPlan(plans.length));
