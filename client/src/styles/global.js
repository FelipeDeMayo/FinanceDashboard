import { createGlobalStyle } from 'styled-components';

export default createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
    padding: 0;
  }

  :root {
    --font-body: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
    --font-display: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;

    --text-primary: #0f172a;
    --text-secondary: #64748b;
    --text-muted: #94a3b8;

    --surface-page: #eceff5;
    --surface-card: #ffffff;
    --surface-muted: #f8fafc;
    --border-subtle: rgba(15, 23, 42, 0.07);

    /* Espaçamento (escala 4px) */
    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-5: 1.25rem;
    --space-6: 1.5rem;
    --space-7: 2rem;
    --space-8: 2.5rem;
    --space-9: 3rem;

    --radius-sm: 10px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-xl: 20px;
    --radius-full: 9999px;

    /* Sombras de superfície */
    --shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.04);
    --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05), 0 4px 14px rgba(15, 23, 42, 0.06);
    --shadow-md: 0 4px 8px rgba(15, 23, 42, 0.04), 0 14px 36px rgba(15, 23, 42, 0.08);
    --shadow-lg: 0 8px 20px rgba(15, 23, 42, 0.06), 0 24px 48px rgba(15, 23, 42, 0.09);
    --shadow-card: var(--shadow-xs), 0 10px 28px rgba(15, 23, 42, 0.07);
    --shadow-focus: 0 0 0 3px rgba(99, 102, 241, 0.2);

    /* Sombras tipográficas (muito leves — profundidade sem “efeito 90”) */
    --text-shadow-sm: 0 1px 1px rgba(15, 23, 42, 0.05);
    --text-shadow-md: 0 1px 2px rgba(15, 23, 42, 0.07), 0 2px 12px rgba(15, 23, 42, 0.04);
    --text-shadow-display: 0 1px 2px rgba(15, 23, 42, 0.08), 0 3px 16px rgba(15, 23, 42, 0.05);

    /* Escala tipográfica fluida */
    --text-2xs: clamp(0.65rem, 0.62rem + 0.12vw, 0.6875rem);
    --text-xs: clamp(0.74rem, 0.7rem + 0.15vw, 0.8125rem);
    --text-sm: clamp(0.82rem, 0.78rem + 0.18vw, 0.875rem);
    --text-base: clamp(0.93rem, 0.88rem + 0.22vw, 1rem);
    --text-md: clamp(0.98rem, 0.92rem + 0.28vw, 1.0625rem);
    --text-lg: clamp(1.08rem, 1rem + 0.35vw, 1.1875rem);
    --text-xl: clamp(1.2rem, 1.05rem + 0.55vw, 1.375rem);
    --text-2xl: clamp(1.32rem, 1.12rem + 0.75vw, 1.55rem);
    --text-3xl: clamp(1.48rem, 1.2rem + 0.95vw, 1.85rem);

    --leading-tight: 1.18;
    --leading-snug: 1.32;
    --leading-normal: 1.58;
    --leading-relaxed: 1.72;

    --tracking-tighter: -0.045em;
    --tracking-tight: -0.035em;
    --tracking-normal: -0.015em;
    --tracking-caps: 0.11em;
  }

  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  body {
    font-family: var(--font-body);
    font-size: var(--text-base);
    line-height: var(--leading-normal);
    font-weight: 400;
    font-optical-sizing: auto;
    color: var(--text-primary);
    background-color: var(--surface-page);
    font-feature-settings: 'liga' 1, 'calt' 1, 'kern' 1, 'ss01' 1;
  }

  h1,
  h2,
  h3,
  h4 {
    font-family: var(--font-display);
    font-weight: 600;
    font-optical-sizing: auto;
    letter-spacing: var(--tracking-tight);
    line-height: var(--leading-tight);
    color: var(--text-primary);
    text-wrap: balance;
  }

  h1 {
    font-size: var(--text-3xl);
    font-weight: 700;
    letter-spacing: var(--tracking-tighter);
    line-height: 1.12;
    text-shadow: var(--text-shadow-display);
  }

  h2 {
    font-size: var(--text-2xl);
    font-weight: 600;
    letter-spacing: var(--tracking-tight);
    text-shadow: var(--text-shadow-md);
  }

  h3 {
    font-size: var(--text-lg);
    font-weight: 600;
    letter-spacing: var(--tracking-normal);
    line-height: var(--leading-snug);
    text-shadow: var(--text-shadow-sm);
  }

  h4 {
    font-size: var(--text-md);
    font-weight: 600;
    letter-spacing: var(--tracking-normal);
    line-height: var(--leading-snug);
    text-shadow: var(--text-shadow-sm);
  }

  button,
  input,
  select,
  textarea {
    font-family: inherit;
  }

  input,
  select,
  textarea {
    font-size: var(--text-sm);
  }

  button {
    cursor: pointer;
    font-size: var(--text-sm);
  }
`;
