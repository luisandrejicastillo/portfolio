import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**", "out/**"],
  },
  ...nextVitals,
  {
    files: [
      "components/resume/CertificateViewer.jsx",
      "components/work/ProjectImageCarousel.jsx",
      "components/work/ProjectModal.jsx",
    ],
    // These effects intentionally reset dependent UI state when the selected item changes.
    rules: {
      "react-hooks/set-state-in-effect": "off",
    },
  },
];

export default eslintConfig;
