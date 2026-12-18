export type FormatId = 'instagram' | 'linkedin' | 'story';
export type ThemeId = 'editorial' | 'dark' | 'forest';

export interface FormatConfig {
  id: FormatId;
  label: string;
  ratioLabel: string;
  aspectClass: string;
}

export interface ThemeConfig {
  id: ThemeId;
  label: string;
  bg: string;
  text: string;
  muted: string;
  accent: string;
  border: string;
}

export const FORMATS: Record<FormatId, FormatConfig> = {
  instagram: {
    id: 'instagram',
    label: 'Carrossel Instagram',
    ratioLabel: '4:5 · 1080×1350',
    aspectClass: 'aspect-[4/5] max-w-[360px]',
  },
  linkedin: {
    id: 'linkedin',
    label: 'Post LinkedIn',
    ratioLabel: '16:9 · 1200×675',
    aspectClass: 'aspect-[16/9] max-w-[520px]',
  },
  story: {
    id: 'story',
    label: 'Story / Reels',
    ratioLabel: '9:16 · 1080×1920',
    aspectClass: 'aspect-[9/16] max-w-[290px]',
  },
};

export const THEMES: Record<ThemeId, ThemeConfig> = {
  editorial: {
    id: 'editorial',
    label: 'Editorial Quente',
    bg: 'bg-[#f6f4ef]',
    text: 'text-stone-900',
    muted: 'text-stone-600',
    accent: 'bg-[#c2410c] text-white',
    border: 'border-stone-300',
  },
  dark: {
    id: 'dark',
    label: 'Estúdio Escuro',
    bg: 'bg-stone-950',
    text: 'text-stone-100',
    muted: 'text-stone-400',
    accent: 'bg-amber-500 text-stone-950',
    border: 'border-stone-800',
  },
  forest: {
    id: 'forest',
    label: 'Minimalista Verde',
    bg: 'bg-[#eef2ee]',
    text: 'text-emerald-950',
    muted: 'text-emerald-800/80',
    accent: 'bg-emerald-800 text-white',
    border: 'border-emerald-900/20',
  },
};

export interface PostPreset {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  body: string;
  cta: string;
  hashtags: string;
}

export const PRESETS: PostPreset[] = [
  {
    id: 'launch',
    label: 'Lançamento',
    eyebrow: 'Novo Projeto',
    headline: 'Menos trabalho manual. Mais tempo para criar.',
    body: 'Automatizámos a triagem de pedidos e poupámos 4 horas por semana à equipa logo no primeiro mês.',
    cta: 'Ver como funciona →',
    hashtags: '#Design #MarketingDigital #Automação #Produtividade',
  },
  {
    id: 'case',
    label: 'Caso Prático',
    eyebrow: 'Antes vs. Depois',
    headline: 'De 3 horas a 30 segundos na produção de peças.',
    body: 'Com regras de tom de voz e templates modulares, cada campanha sai consistente em todos os canais.',
    cta: 'Explorar processo →',
    hashtags: '#SocialMedia #UXDesign #Workflows #IA',
  },
  {
    id: 'tip',
    label: 'Dica Rápida',
    eyebrow: 'Guia Prático',
    headline: '3 erros que travam a conversão no seu feed.',
    body: '1. Texto pequeno demais. 2. Falta de contraste. 3. CTA escondido no final da legenda.',
    cta: 'Guardar para depois →',
    hashtags: '#Conteúdo #DesignGráfico #Conversão',
  },
];
