/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    borderRadius: { DEFAULT: '16px', none: '0', sm: '8px', lg: '24px', xl: '32px', full: '9999px' },
    boxShadow: {
      none: 'none', pixel: 'var(--soft-shadow)', 'pixel-lg': 'var(--soft-shadow)',
      'pixel-sm': '0 4px 16px color-mix(in srgb, var(--shadow) 8%, transparent)', 'pixel-flat': 'none',
    },
    borderWidth: { DEFAULT: '1px', 0: '0', 1: '1px', 2: '2px', 4: '4px' },
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {
      colors: {
        // The two moods, theme-independent. Only S00's airlock needs these —
        // it is the one place that renders both palettes at the same instant.
        day: {
          bg: 'var(--day-bg)',
          gold: 'var(--day-gold)',
          sec: 'var(--day-sec)',
          text: 'var(--day-text)',
          raised: 'var(--day-raised)',
          sunken: 'var(--day-sunken)',
        },
        night: {
          bg: 'var(--night-bg)',
          gold: 'var(--night-gold)',
          sec: 'var(--night-sec)',
          text: 'var(--night-text)',
          raised: 'var(--night-raised)',
          sunken: 'var(--night-sunken)',
        },
        // The four spec names under whichever mood is active.
        'bg-primary': 'var(--bg-primary)',
        'accent-gold': 'var(--accent-gold)',
        'accent-secondary': 'var(--accent-secondary)',
        'text-primary': 'var(--text-primary)',
        star: 'var(--star)',
        // Theme-mapped semantic tokens (§2.2)
        bg: 'var(--bg)',
        'bg-raised': 'var(--bg-raised)',
        'bg-sunken': 'var(--bg-sunken)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        'ink-mute': 'var(--ink-mute)',
        line: 'var(--line)',
        brand: 'var(--brand)',
        'on-brand': 'var(--on-brand)',
        accent: 'var(--accent)',
        'on-accent': 'var(--on-accent)',
        focus: 'var(--focus)',
        error: 'var(--error)',
        success: 'var(--success)',
        warn: 'var(--warn)',
      },
      fontFamily: {
        display: ['"Manrope"', '"Segoe UI"', 'sans-serif'],
        ui: ['"Manrope"', '"Segoe UI"', 'sans-serif'],
        body: ['"Manrope"', '"Segoe UI"', 'sans-serif'],
      },
      fontSize: {
        display: ['var(--t-display)', { lineHeight: '1.05' }],
        h1: ['var(--t-h1)', { lineHeight: '1.15' }],
        h2: ['var(--t-h2)', { lineHeight: '1.15' }],
        h3: ['var(--t-h3)', { lineHeight: '1.15' }],
        lead: ['var(--t-lead)', { lineHeight: '1.65' }],
        body: ['var(--t-body)', { lineHeight: '1.65' }],
        small: ['var(--t-small)', { lineHeight: '1.55' }],
        label: ['var(--t-label)', { lineHeight: '1.2', letterSpacing: '0.08em' }],
      },
      spacing: {
        1: '4px', 2: '8px', 3: '12px', 4: '16px',
        6: '24px', 8: '32px', 12: '48px', 16: '64px',
        24: '96px', 32: '128px', 40: '160px',
      },
      maxWidth: { container: '1200px', measure: '62ch' },
      transitionTimingFunction: {
        'steps-4': 'cubic-bezier(.2,.7,.2,1)',
        'steps-8': 'cubic-bezier(.2,.7,.2,1)',
      },
    },
  },
  plugins: [],
}
