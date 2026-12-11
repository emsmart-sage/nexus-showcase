"use client";

import { Body1, Box, H2, H3, H4, Paper, Stack } from "it-data-nexus-ui-library";
import { options } from "./data";
import ComponentDemoPage from "../components/ComponentDemoPage";

const OptionRow = ({
  optionNumber,
  description,
  children,
}: {
  optionNumber: string | number;
  description: string;
  children: React.ReactNode;
}) => (
  <Stack direction="column" spacing={1}>
    <H4 sx={{ color: "text.secondary" }}>Option{optionNumber}</H4>
    <Body1>{description}</Body1>
    <Box sx={{ display: "flex", alignItems: "center", paddingTop: 1 }}>
      {children}
    </Box>
  </Stack>
);



const LogoOptionsPage = () => {
  const title = "Logo Options";

  const sageOptions = options.filter(
    (o) =>
      o.description.includes("Sage") && !/^7[A-Z]/.test(String(o.optionNumber)),
  );
  const arialOptions = options.filter((o) => o.description.includes("Arial"));
  const option7Variants = options.filter(({ optionNumber }) =>
    String(optionNumber).startsWith("7"),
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
          <H3 sx={{ mb: 4 }}>Sage fonts</H3>
          <Stack direction="column" spacing={4} sx={{ mt: 2 }}>
            {sageOptions.map(({ optionNumber, description, Component }) => (
              <OptionRow
                key={optionNumber}
                optionNumber={optionNumber}
                description={description}
              >
                <Component size="lg" />
              </OptionRow>
            ))}
          </Stack>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <H3 sx={{ mb: 4 }}>Option 7 variants following Brand guidance</H3>
          <Stack direction="column" spacing={4} sx={{ mt: 2 }}>
            {option7Variants.map(({ optionNumber, description, Component }) => (
              <OptionRow
                key={optionNumber}
                optionNumber={optionNumber}
                description={description}
              >
                <Component size="lg" />
              </OptionRow>
            ))}
          </Stack>
        </Paper>

        <Paper sx={{ p: 2 }}>
          <H3 sx={{ mb: 4 }}>Arial</H3>
          <Stack direction="column" spacing={4} sx={{ mt: 2 }}>
            {arialOptions.map(({ optionNumber, description, Component }) => (
              <OptionRow
                key={optionNumber}
                optionNumber={optionNumber}
                description={description}
              >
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
