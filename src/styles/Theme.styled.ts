export const theme = {
  font: {
    body: "Sora, sans-serif",
    heading: "Sora, sans-serif",
  },
  fontWeight: { regular: 400, bold: 600 },
  fontSize: {
    h1: "2.25rem",
    h2: "2rem",
    h3: "1.25rem",
    h4: "1.125rem",
    body: "1rem",
    small: "0.875rem",
    xs: "0.75rem",
  },
  color: {
    text: "#202624",
    background: "#EDE6D7",
    surface: "#F6F2E9", // kort, formularer
    primary: "#B3EA52", // knapper, links
    border: "#9A9C92",
    error: "#D64545",
  },
  radius: { sm: "4px", md: "8px", lg: "12px", pill: "999px" },
  space: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    xxl: "48px",
  },
  layout: {
    contentWidth: "1200px",
  },
};

export type Theme = typeof theme;
