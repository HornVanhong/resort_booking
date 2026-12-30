/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        // shadcn/ui semantic tokens mapped to the approved Option 4 palette
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },
        input: 'var(--input)',
        ring: 'var(--ring)',
        forest: {
          DEFAULT: '#1B3B2F',
          900: '#122820',
          800: '#1B3B2F',
          700: '#244B3A',
          600: '#2F5D50',
          100: '#E3EEE8',
        },
        brass: {
          DEFAULT: '#B8925A',
          700: '#7A5D30',
          500: '#B8925A',
          300: '#D7B477',
          100: '#F5ECDA',
        },
        cream: {
          DEFAULT: '#F7F3EB',
          50: '#F7F3EB',
          100: '#EFEAE0',
          200: '#E6E0D4',
        },
        border: {
          DEFAULT: '#E6E0D4',
          strong: '#C9C1B2',
        },
        ink: {
          DEFAULT: '#1E2923',
          900: '#1E2923',
          600: '#5A665F',
          500: '#6F7B74',
        },
        terracotta: '#A8553B',
        status: {
          success: '#1D5740',
          'success-bg': '#E3EEE8',
          warning: '#7D5717',
          'warning-bg': '#F8EFD9',
          info: '#1D4E61',
          'info-bg': '#E4EEF2',
          danger: '#9C3D32',
          'danger-bg': '#FAE7E4',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Noto Serif Khmer"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Noto Sans Khmer"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
        control: '10px',
        pill: '9999px',
      },
      boxShadow: {
        search: '0 18px 40px -16px rgba(27, 59, 47, 0.16)',
        card: '0 6px 24px -12px rgba(27, 59, 47, 0.10)',
        sticky: '0 14px 32px -18px rgba(27, 59, 47, 0.22)',
        popover: '0 16px 36px -12px rgba(18, 40, 32, 0.20)',
      },
      maxWidth: {
        page: '1280px',
        editorial: '1120px',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
