module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "charcoal-black": "#171717",
        "midnight-night": "#0E1012",
        "warm-ivory": "#F3EEE3",
        "ivory-offwhite": "#FAF7F2",
        "palestinian-red": "#D92D3A",
        "palestinian-green": "#007A3D",
        "primary-soft": "#FFEDEB",
        "secondary-soft": "#C4FFCD",
        "light-surface": "#F3EEE3",
        "light-on-surface": "#171717",
        "light-surface-container": "#FAF7F2",
        "light-on-surface-container": "#171717",
        "light-surface-container-low": "#FFFFFF",
        "light-on-surface-container-low": "#171717",
        "light-surface-muted": "#615E56",
        "light-primary": "#D92D3A",
        "light-on-primary": "#FFFFFF",
        "light-secondary": "#007A3D",
        "light-on-secondary": "#FFFFFF",
        "light-outline": "#D8D2C5",
        "light-outline-subtle": "#E7E2D7",
        "dark-surface": "#0E1012",
        "dark-on-surface": "#F3EEE3",
        "dark-surface-container": "#17191C",
        "dark-on-surface-container": "#F3EEE3",
        "dark-surface-container-highest": "#22252A",
        "dark-on-surface-container-highest": "#F3EEE3",
        "dark-surface-muted": "#AFABA1",
        "dark-primary": "#D92D3A",
        "dark-on-primary": "#FFFFFF",
        "dark-secondary": "#007A3D",
        "dark-on-secondary": "#FFFFFF",
        "dark-outline": "#2C3036",
        "dark-outline-subtle": "#22252A"
      },
      borderRadius: {
        none: "0px",
        sm: "12px",
        DEFAULT: "18px",
        md: "18px",
        lg: "20px",
        card: "24px",
        section: "28px",
        full: "9999px"
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section-sm": "48px",
        "section-lg": "80px",
        "page-margin": "24px"
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        headline: ['"Space Grotesk"', "sans-serif"],
        title: ['"Inter"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
        label: ['"Inter"', "sans-serif"]
      },
      fontSize: {
        "display-xl": ["72px", { lineHeight: "74px", letterSpacing: "-2px", fontWeight: "700" }],
        "display-xl-mobile": ["32px", { lineHeight: "36px", letterSpacing: "-1px", fontWeight: "700" }],
        "display-lg": ["52px", { lineHeight: "56px", letterSpacing: "-1.5px", fontWeight: "700" }],
        "display-lg-mobile": ["30px", { lineHeight: "34px", letterSpacing: "-0.75px", fontWeight: "700" }],
        "headline-lg": ["36px", { lineHeight: "42px", letterSpacing: "-0.75px", fontWeight: "700" }],
        "headline-lg-mobile": ["26px", { lineHeight: "32px", letterSpacing: "-0.5px", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "30px", letterSpacing: "-0.25px", fontWeight: "700" }],
        "headline-sm": ["20px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "700" }],
        "title-md": ["18px", { lineHeight: "26px", letterSpacing: "-0.1px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.5px", fontWeight: "700" }],
        "label-md": ["13px", { lineHeight: "18px", letterSpacing: "0.25px", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.5px", fontWeight: "600" }],
        "arabic-display": ["48px", { lineHeight: "58px", letterSpacing: "0px", fontWeight: "700" }],
        "arabic-display-mobile": ["30px", { lineHeight: "38px", letterSpacing: "0px", fontWeight: "700" }],
        "arabic-body": ["16px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }]
      },
      transitionDuration: {
        "press-snap": "120ms",
        "card-lift": "180ms",
        "section-reveal": "400ms"
      },
      transitionDelay: {
        "press-snap": "0ms",
        "card-lift": "0ms",
        "section-reveal": "0ms"
      },
      transitionTimingFunction: {
        "press-snap": "cubic-bezier(0.2, 0, 0, 1)",
        "card-lift": "cubic-bezier(0.16, 1, 0.3, 1)",
        "section-reveal": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  }
};
