// lib/i18n/plans.ts
// Traducciones de PLANS (lib/config.ts) — mismo patrón que toolsCategories.ts:
// el español vive en el array original; aquí solo los overrides de los
// otros 9 idiomas, con fallback automático al español si falta alguno.

import type { Plan } from "@/lib/config";
import type { AppLocale } from "./config";

interface PlanOverride {
  label: string;
  badge?: string;
  features: string[];
  cta: string;
}
type PlanTMap = Partial<Record<Exclude<AppLocale, "es">, PlanOverride>>;

export const PLAN_TRANSLATIONS: Record<string, PlanTMap> = {
  free: {
    en: { label: "Free", features: ["Access to all tools", "5 daily uses per tool", "No sign-up required", "Results in seconds"], cta: "Start for free" },
    fr: { label: "Gratuit", features: ["Accès à tous les outils", "5 utilisations quotidiennes par outil", "Aucune inscription requise", "Résultats en quelques secondes"], cta: "Commencer gratuitement" },
    de: { label: "Kostenlos", features: ["Zugriff auf alle Tools", "5 tägliche Nutzungen pro Tool", "Keine Anmeldung erforderlich", "Ergebnisse in Sekunden"], cta: "Kostenlos starten" },
    it: { label: "Gratuito", features: ["Accesso a tutti gli strumenti", "5 usi giornalieri per strumento", "Nessuna registrazione richiesta", "Risultati in pochi secondi"], cta: "Inizia gratis" },
    pt: { label: "Grátis", features: ["Acesso a todas as ferramentas", "5 usos diários por ferramenta", "Sem registo necessário", "Resultados em segundos"], cta: "Começar grátis" },
    tr: { label: "Ücretsiz", features: ["Tüm araçlara erişim", "Araç başına günde 5 kullanım", "Kayıt gerekmez", "Saniyeler içinde sonuç"], cta: "Ücretsiz başla" },
    ko: { label: "무료", features: ["모든 도구 이용 가능", "도구당 하루 5회 사용", "회원가입 불필요", "몇 초 만에 결과 확인"], cta: "무료로 시작하기" },
    zh: { label: "免费", features: ["使用所有工具", "每个工具每天5次", "无需注册", "几秒钟内出结果"], cta: "免费开始" },
    ja: { label: "無料", features: ["すべてのツールにアクセス可能", "ツールごとに1日5回利用可能", "登録不要", "数秒で結果が得られます"], cta: "無料で始める" },
  },
  // Bug: este plan ("semanal", 2,99€/semana) no tenía NINGUNA entrada aquí, así
  // que nunca se traducía a los otros 9 idiomas (siempre salía en español) y
  // además su priceId leía una variable de entorno con el nombre equivocado
  // (NEXT_PUBLIC_STRIPE_PRICE_WEEKLY en vez de la real,
  // NEXT_PUBLIC_STRIPE_PRICE_PRO_TOTAL_SEMANAL), lo que rompía el botón de pago
  // (ver fix en lib/config.ts) y tampoco existía en prisma/seed.ts, así que el
  // webhook de Stripe no habría podido activar la suscripción en la BD
  // (ver fix en prisma/seed.ts).
  semanal: {
    en: { label: "Weekly Pro", badge: "Try risk-free", features: ["Unlimited access to EVERYTHING", "Upload PDF in any tool ✨", "No ads anywhere on the platform", "Cancel anytime"], cta: "Try 7 days — €2.99/week" },
    fr: { label: "Pro Hebdomadaire", badge: "Essai sans engagement", features: ["Accès illimité à TOUT", "Téléversez un PDF dans n'importe quel outil ✨", "Aucune publicité sur toute la plateforme", "Annulez quand vous voulez"], cta: "Essayer 7 jours — 2,99€/semaine" },
    de: { label: "Pro Wöchentlich", badge: "Unverbindlich testen", features: ["Unbegrenzter Zugriff auf ALLES", "PDF in jedem Tool hochladen ✨", "Keine Werbung auf der gesamten Plattform", "Jederzeit kündbar"], cta: "7 Tage testen — 2,99 €/Woche" },
    it: { label: "Pro Settimanale", badge: "Prova senza impegno", features: ["Accesso illimitato a TUTTO", "Carica PDF in qualsiasi strumento ✨", "Nessuna pubblicità su tutta la piattaforma", "Annulla quando vuoi"], cta: "Prova 7 giorni — 2,99€/settimana" },
    pt: { label: "Pro Semanal", badge: "Experimenta sem compromisso", features: ["Acesso ilimitado a TUDO", "Carregue PDF em qualquer ferramenta ✨", "Sem anúncios em toda a plataforma", "Cancela quando quiseres"], cta: "Experimenta 7 dias — 2,99€/semana" },
    tr: { label: "Haftalık Pro", badge: "Taahhütsüz dene", features: ["HER ŞEYE sınırsız erişim", "Herhangi bir araçta PDF yükleyin ✨", "Platformun tamamında reklam yok", "İstediğin zaman iptal et"], cta: "7 gün dene — haftalık 2,99€" },
    ko: { label: "주간 Pro", badge: "부담 없이 체험", features: ["모든 기능 무제한 이용", "모든 도구에서 PDF 업로드 ✨", "전체 플랫폼 광고 없음", "언제든지 취소 가능"], cta: "7일 체험 — 주 2.99€" },
    zh: { label: "每周专业版", badge: "无风险试用", features: ["无限使用所有功能", "在任何工具中上传 PDF ✨", "整个平台无广告", "随时可取消"], cta: "试用7天 — 每周2.99€" },
    ja: { label: "週間Pro", badge: "気軽にお試し", features: ["すべてに無制限アクセス", "どのツールでもPDFアップロード可能 ✨", "プラットフォーム全体で広告なし", "いつでもキャンセル可能"], cta: "7日間お試し — 週額2.99€" },
  },
  categoria: {
    en: { label: "Category Pro", badge: "Most flexible", features: ["Choose 1 full category", "Unlimited uses in that category", "Upload PDF in text tools ✨", "No ads in your category", "Full history"], cta: "Choose category — €5.99/mo" },
    fr: { label: "Catégorie Pro", badge: "Le plus flexible", features: ["Choisissez 1 catégorie complète", "Utilisations illimitées dans cette catégorie", "Téléversez un PDF dans les outils texte ✨", "Sans publicité dans votre catégorie", "Historique complet"], cta: "Choisir la catégorie — 5,99€/mois" },
    de: { label: "Kategorie Pro", badge: "Am flexibelsten", features: ["Wählen Sie 1 vollständige Kategorie", "Unbegrenzte Nutzung in dieser Kategorie", "PDF in Text-Tools hochladen ✨", "Keine Werbung in Ihrer Kategorie", "Vollständiger Verlauf"], cta: "Kategorie wählen — 5,99 €/Monat" },
    it: { label: "Categoria Pro", badge: "Più flessibile", features: ["Scegli 1 categoria completa", "Usi illimitati in quella categoria", "Carica PDF negli strumenti di testo ✨", "Nessuna pubblicità nella tua categoria", "Cronologia completa"], cta: "Scegli categoria — 5,99€/mese" },
    pt: { label: "Categoria Pro", badge: "Mais flexível", features: ["Escolha 1 categoria completa", "Usos ilimitados nessa categoria", "Carregue PDF nas ferramentas de texto ✨", "Sem anúncios na sua categoria", "Histórico completo"], cta: "Escolher categoria — 5,99€/mês" },
    tr: { label: "Kategori Pro", badge: "En esnek", features: ["1 tam kategori seçin", "O kategoride sınırsız kullanım", "Metin araçlarında PDF yükleyin ✨", "Kategorinizde reklam yok", "Tam geçmiş"], cta: "Kategori seç — 5,99€/ay" },
    ko: { label: "카테고리 Pro", badge: "가장 유연함", features: ["카테고리 1개 전체 선택", "해당 카테고리 무제한 사용", "텍스트 도구에서 PDF 업로드 ✨", "선택한 카테고리 광고 없음", "전체 기록 저장"], cta: "카테고리 선택 — 월 5.99€" },
    zh: { label: "分类专业版", badge: "最灵活", features: ["选择1个完整分类", "该分类无限次使用", "在文本工具中上传 PDF ✨", "所选分类无广告", "完整历史记录"], cta: "选择分类 — 5.99€/月" },
    ja: { label: "カテゴリーPro", badge: "最も柔軟", features: ["1つの完全なカテゴリーを選択", "そのカテゴリー内は無制限利用", "テキストツールでPDFアップロード ✨", "選択カテゴリーは広告なし", "完全な履歴"], cta: "カテゴリーを選ぶ — 月額5.99€" },
  },
  pro: {
    en: { label: "Total Pro", badge: "Most popular", features: ["Unlimited access to EVERYTHING", "Upload PDF in any tool ✨", "No ads anywhere on the platform", "Priority speed", "Full history", "Early access to new features"], cta: "Go Pro — €9.99/mo" },
    fr: { label: "Pro Total", badge: "Le plus populaire", features: ["Accès illimité à TOUT", "Téléversez un PDF dans n'importe quel outil ✨", "Aucune publicité sur toute la plateforme", "Vitesse prioritaire", "Historique complet", "Accès anticipé aux nouveautés"], cta: "Passer Pro — 9,99€/mois" },
    de: { label: "Pro Komplett", badge: "Am beliebtesten", features: ["Unbegrenzter Zugriff auf ALLES", "PDF in jedem Tool hochladen ✨", "Keine Werbung auf der gesamten Plattform", "Prioritätsgeschwindigkeit", "Vollständiger Verlauf", "Früher Zugang zu Neuheiten"], cta: "Pro werden — 9,99 €/Monat" },
    it: { label: "Pro Totale", badge: "Più popolare", features: ["Accesso illimitato a TUTTO", "Carica PDF in qualsiasi strumento ✨", "Nessuna pubblicità su tutta la piattaforma", "Velocità prioritaria", "Cronologia completa", "Accesso anticipato alle novità"], cta: "Diventa Pro — 9,99€/mese" },
    pt: { label: "Pro Total", badge: "Mais popular", features: ["Acesso ilimitado a TUDO", "Carregue PDF em qualquer ferramenta ✨", "Sem anúncios em toda a plataforma", "Velocidade prioritária", "Histórico completo", "Acesso antecipado a novidades"], cta: "Tornar-se Pro — 9,99€/mês" },
    tr: { label: "Tam Pro", badge: "En popüler", features: ["HER ŞEYE sınırsız erişim", "Herhangi bir araçta PDF yükleyin ✨", "Platformun tamamında reklam yok", "Öncelikli hız", "Tam geçmiş", "Yeniliklere erken erişim"], cta: "Pro Ol — 9,99€/ay" },
    ko: { label: "토탈 Pro", badge: "가장 인기", features: ["모든 기능 무제한 이용", "모든 도구에서 PDF 업로드 ✨", "전체 플랫폼 광고 없음", "우선 처리 속도", "전체 기록 저장", "신기능 우선 이용"], cta: "Pro 시작하기 — 월 9.99€" },
    zh: { label: "全能专业版", badge: "最受欢迎", features: ["无限使用所有功能", "在任何工具中上传 PDF ✨", "整个平台无广告", "优先处理速度", "完整历史记录", "新功能优先体验"], cta: "升级专业版 — 9.99€/月" },
    ja: { label: "トータルPro", badge: "一番人気", features: ["すべてに無制限アクセス", "どのツールでもPDFアップロード可能 ✨", "プラットフォーム全体で広告なし", "優先処理速度", "完全な履歴", "新機能の早期アクセス"], cta: "Proになる — 月額9.99€" },
  },
  anual: {
    en: { label: "Annual Pro", badge: "Save €40", features: ["Everything in Total Pro", "Equivalent to €6.67/mo", "2 months free vs. monthly", "Simplified annual invoice", "Price locked forever"], cta: "Annual Pro — €79.99/yr" },
    fr: { label: "Pro Annuel", badge: "Économisez 40€", features: ["Tout ce qui est inclus dans Pro Total", "Équivaut à 6,67€/mois", "2 mois offerts par rapport au mensuel", "Facture annuelle simplifiée", "Prix bloqué pour toujours"], cta: "Pro Annuel — 79,99€/an" },
    de: { label: "Pro Jährlich", badge: "40 € sparen", features: ["Alles aus Pro Komplett", "Entspricht 6,67 €/Monat", "2 Monate gratis im Vergleich zum Monatsplan", "Vereinfachte Jahresrechnung", "Preis für immer garantiert"], cta: "Jährlich Pro — 79,99 €/Jahr" },
    it: { label: "Pro Annuale", badge: "Risparmia 40€", features: ["Tutto di Pro Totale", "Equivale a 6,67€/mese", "2 mesi gratis rispetto al mensile", "Fattura annuale semplificata", "Prezzo bloccato per sempre"], cta: "Pro Annuale — 79,99€/anno" },
    pt: { label: "Pro Anual", badge: "Poupe 40€", features: ["Tudo o que há no Pro Total", "Equivale a 6,67€/mês", "2 meses grátis em relação ao mensal", "Fatura anual simplificada", "Preço bloqueado para sempre"], cta: "Pro Anual — 79,99€/ano" },
    tr: { label: "Yıllık Pro", badge: "40€ tasarruf edin", features: ["Tam Pro'daki her şey", "Aylık 6,67€'ya eşdeğer", "Aylık plana göre 2 ay ücretsiz", "Basitleştirilmiş yıllık fatura", "Fiyat sonsuza kadar sabit"], cta: "Yıllık Pro — 79,99€/yıl" },
    ko: { label: "연간 Pro", badge: "40€ 절약", features: ["토탈 Pro의 모든 기능", "월 6.67€ 상당", "월간 대비 2개월 무료", "간편한 연간 청구서", "가격 영구 고정"], cta: "연간 Pro — 79.99€/년" },
    zh: { label: "年度专业版", badge: "节省40€", features: ["全能专业版的所有功能", "相当于6.67€/月", "比月付节省2个月", "简化的年度账单", "价格永久锁定"], cta: "年度专业版 — 79.99€/年" },
    ja: { label: "年間Pro", badge: "40€節約", features: ["トータルProのすべての機能", "月額6.67€相当", "月払いより2ヶ月分お得", "簡素化された年間請求", "価格永久固定"], cta: "年間Pro — 年額79.99€" },
  },
  empresa: {
    en: { label: "Business", features: ["Licenses for entire teams", "Corporate admin dashboard", "Custom API integration", "SLA and dedicated support", "Corporate billing"], cta: "Contact sales" },
    fr: { label: "Entreprise", features: ["Licences pour équipes complètes", "Tableau de bord d'administration", "Intégration API personnalisée", "SLA et support dédié", "Facturation d'entreprise"], cta: "Contacter les ventes" },
    de: { label: "Unternehmen", features: ["Lizenzen für ganze Teams", "Unternehmens-Admin-Dashboard", "Individuelle API-Integration", "SLA und dedizierter Support", "Unternehmensabrechnung"], cta: "Vertrieb kontaktieren" },
    it: { label: "Azienda", features: ["Licenze per interi team", "Pannello di amministrazione aziendale", "Integrazione API personalizzata", "SLA e supporto dedicato", "Fatturazione aziendale"], cta: "Contatta le vendite" },
    pt: { label: "Empresa", features: ["Licenças para equipas completas", "Painel de administração corporativo", "Integração de API personalizada", "SLA e suporte dedicado", "Faturação corporativa"], cta: "Contactar vendas" },
    tr: { label: "Kurumsal", features: ["Tüm ekipler için lisanslar", "Kurumsal yönetim paneli", "Özel API entegrasyonu", "SLA ve özel destek", "Kurumsal faturalama"], cta: "Satışla iletişime geçin" },
    ko: { label: "기업용", features: ["전체 팀 라이선스", "기업 관리자 대시보드", "맞춤형 API 연동", "SLA 및 전담 지원", "기업 청구서 발행"], cta: "영업팀에 문의하기" },
    zh: { label: "企业版", features: ["整个团队的许可证", "企业管理后台", "定制化 API 集成", "SLA 与专属支持", "企业账单"], cta: "联系销售" },
    ja: { label: "ビジネス", features: ["チーム全体向けライセンス", "企業管理ダッシュボード", "カスタムAPI連携", "SLAと専任サポート", "企業向け請求"], cta: "営業へのお問い合わせ" },
  },
};

// ── Periodo de facturación ("semana" / "mes" / "año") ──
// Bug histórico: plan.period nunca se traducía y siempre salía en español
// en las tarjetas de precio, aunque el resto de la página sí cambiara de idioma.
const PERIOD_TRANSLATIONS: Record<Exclude<AppLocale, "es">, Record<"semana" | "mes" | "año", string>> = {
  en: { semana: "week", mes: "mo", "año": "yr" },
  fr: { semana: "semaine", mes: "mois", "año": "an" },
  de: { semana: "Woche", mes: "Monat", "año": "Jahr" },
  it: { semana: "settimana", mes: "mese", "año": "anno" },
  pt: { semana: "semana", mes: "mês", "año": "ano" },
  tr: { semana: "hafta", mes: "ay", "año": "yıl" },
  ko: { semana: "주", mes: "월", "año": "년" },
  zh: { semana: "周", mes: "月", "año": "年" },
  ja: { semana: "週", mes: "月", "año": "年" },
};

export function localizePeriod(period: Plan["period"], locale: AppLocale): string {
  if (!period) return "";
  if (locale === "es") return period;
  return PERIOD_TRANSLATIONS[locale as Exclude<AppLocale, "es">]?.[period] ?? period;
}

export function localizePlan(plan: Plan, locale: AppLocale): Plan {
  if (locale === "es") return plan;
  const t = PLAN_TRANSLATIONS[plan.id]?.[locale as Exclude<AppLocale, "es">];
  const translatedPeriod = localizePeriod(plan.period, locale) as Plan["period"];
  if (!t) return { ...plan, period: translatedPeriod };
  return { ...plan, label: t.label, badge: t.badge ?? plan.badge, features: t.features, cta: t.cta, period: translatedPeriod };
}

export function localizePlans(plans: Plan[], locale: AppLocale): Plan[] {
  return plans.map((p) => localizePlan(p, locale));
}

// ── Tabla comparativa de la página de precios ──
interface FeatureRowOverride { label: string; free: string; cat: string; pro: string; anual: string; empresa: string }
type FeatureRowsTMap = Partial<Record<Exclude<AppLocale, "es">, FeatureRowOverride[]>>;

const ALL_TXT: Record<Exclude<AppLocale, "es">, string> = {
  en: "All (20+)", fr: "Toutes (20+)", de: "Alle (20+)", it: "Tutti (20+)", pt: "Todas (20+)",
  tr: "Tümü (20+)", ko: "전체 (20+)", zh: "全部 (20+)", ja: "すべて (20+)",
};
const UNLIMITED_TXT: Record<Exclude<AppLocale, "es">, string> = {
  en: "Unlimited", fr: "Illimité", de: "Unbegrenzt", it: "Illimitati", pt: "Ilimitados",
  tr: "Sınırsız", ko: "무제한", zh: "无限", ja: "無制限",
};

export const FEATURE_ROW_LABELS: Record<Exclude<AppLocale, "es">, string[]> = {
  en: ["Available tools", "Daily uses per tool", "Upload PDF in text tools", "No ads", "Full history", "Priority speed", "Early access to new features", "Dedicated support", "Custom API integration"],
  fr: ["Outils disponibles", "Utilisations quotidiennes par outil", "Téléverser un PDF dans les outils texte", "Sans publicité", "Historique complet", "Vitesse prioritaire", "Accès anticipé aux nouveautés", "Support dédié", "Intégration API personnalisée"],
  de: ["Verfügbare Tools", "Tägliche Nutzungen pro Tool", "PDF in Text-Tools hochladen", "Keine Werbung", "Vollständiger Verlauf", "Prioritätsgeschwindigkeit", "Früher Zugang zu Neuheiten", "Dedizierter Support", "Individuelle API-Integration"],
  it: ["Strumenti disponibili", "Usi giornalieri per strumento", "Carica PDF negli strumenti di testo", "Nessuna pubblicità", "Cronologia completa", "Velocità prioritaria", "Accesso anticipato alle novità", "Supporto dedicato", "Integrazione API personalizzata"],
  pt: ["Ferramentas disponíveis", "Usos diários por ferramenta", "Carregar PDF nas ferramentas de texto", "Sem anúncios", "Histórico completo", "Velocidade prioritária", "Acesso antecipado a novidades", "Suporte dedicado", "Integração de API personalizada"],
  tr: ["Mevcut araçlar", "Araç başına günlük kullanım", "Metin araçlarında PDF yükleme", "Reklamsız", "Tam geçmiş", "Öncelikli hız", "Yeniliklere erken erişim", "Özel destek", "Özel API entegrasyonu"],
  ko: ["사용 가능한 도구", "도구당 일일 사용량", "텍스트 도구에서 PDF 업로드", "광고 없음", "전체 기록 저장", "우선 처리 속도", "신기능 우선 이용", "전담 지원", "맞춤형 API 연동"],
  zh: ["可用工具", "每个工具每日使用次数", "在文本工具中上传 PDF", "无广告", "完整历史记录", "优先处理速度", "新功能优先体验", "专属支持", "定制化 API 集成"],
  ja: ["利用可能なツール", "ツールごとの1日の利用回数", "テキストツールでPDFアップロード", "広告なし", "完全な履歴", "優先処理速度", "新機能の早期アクセス", "専任サポート", "カスタムAPI連携"],
};

export function localizeFeatureRows(
  rows: { label: string; free: string | boolean; cat: string | boolean; pro: string | boolean; anual: string | boolean; empresa: string | boolean }[],
  locale: AppLocale
) {
  if (locale === "es") return rows;
  const labels = FEATURE_ROW_LABELS[locale as Exclude<AppLocale, "es">];
  const all = ALL_TXT[locale as Exclude<AppLocale, "es">];
  const unlimited = UNLIMITED_TXT[locale as Exclude<AppLocale, "es">];
  if (!labels) return rows;
  return rows.map((row, i) => ({
    ...row,
    label: labels[i] || row.label,
    free: row.free === "Todas (20+)" ? all : row.free === "5" ? "5" : row.free,
    cat: row.cat === "1 categoría completa" ? (
      { en: "1 full category", fr: "1 catégorie complète", de: "1 vollständige Kategorie", it: "1 categoria completa", pt: "1 categoria completa", tr: "1 tam kategori", ko: "카테고리 1개", zh: "1个完整分类", ja: "1つの完全なカテゴリー" }[locale as Exclude<AppLocale, "es">]
    ) : row.cat === "Ilimitados" ? unlimited : row.cat,
    pro: row.pro === "Todas (20+)" ? all : row.pro === "Ilimitados" ? unlimited : row.pro,
    anual: row.anual === "Todas (20+)" ? all : row.anual === "Ilimitados" ? unlimited : row.anual,
    empresa: row.empresa === "Todas + API" ? (
      { en: "All + API", fr: "Toutes + API", de: "Alle + API", it: "Tutti + API", pt: "Todas + API", tr: "Tümü + API", ko: "전체 + API", zh: "全部 + API", ja: "すべて + API" }[locale as Exclude<AppLocale, "es">]
    ) : row.empresa === "Ilimitados" ? unlimited : row.empresa,
  }));
}
