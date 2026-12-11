"use client";

import { Box, H2, H3, Paper, Stack } from "it-data-nexus-ui-library";
import { options } from "./data";
import ComponentDemoPage from "../components/ComponentDemoPage";

const OptionRow = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
    <Box
      component="span"
      sx={{
        fontSize: 11,
        fontFamily: "monospace",
        opacity: 0.55,
        color: "var(--sage-text-default)",
      }}
    >
      {label}
    </Box>
    <Box sx={{ display: "flex", alignItems: "center" }}>{children}</Box>
  </Box>
);



const LogoOptionsPage = () => {
  const title = "Logo Options";

  const sageOptions = options.filter(
    (o) => o.label.includes("Sage") && !/^Option 7[A-Z]/.test(o.label),
  );
  const arialOptions = options.filter((o) => o.label.includes("Arial"));
  const option7Variants = options.filter(({ label }) =>
    label.includes("Option 7"),
  );

  return (
    <ComponentDemoPage title={title}>
      <H2>{title}</H2>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 4,
          mt: 4,
          "@media (max-width: 680px)": {
            gridTemplateColumns: "1fr",
          },
        }}
      >
        <Paper sx={{ p: 2 }}>
          <H3>Sage fonts</H3>
          <Stack direction="column" spacing={6} sx={{ mt: 2 }}>
            {sageOptions.map(({ label, Component }) => (
              <OptionRow key={label} label={label}>
                <Component size="lg" />
              </OptionRow>
            ))}
          </Stack>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <H3>Option 7 variants following Brand guidance</H3>
          <Stack direction="column" spacing={6} sx={{ mt: 2 }}>
            {option7Variants.map(({ label, Component }) => (
              <OptionRow key={label} label={label}>
                <Component size="lg" />
              </OptionRow>
            ))}
          </Stack>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <H3>Arial</H3>
          <Stack direction="column" spacing={6} sx={{ mt: 2 }}>
            {arialOptions.map(({ label, Component }) => (
              <OptionRow key={label} label={label}>
                <Component size="lg" />
              </OptionRow>
            ))}
          </Stack>
        </Paper>
      </Box>
    </ComponentDemoPage>
  );
};

export default LogoOptionsPage;
