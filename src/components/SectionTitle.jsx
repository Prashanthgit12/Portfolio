import { Box, Typography } from "@mui/material";

export default function SectionTitle({ title, subtitle }) {
  return (
    <Box sx={{ textAlign: "center", mb: 5 }}>
      <Typography
        variant="h4"
        sx={{
          mb: 1,
          background: "linear-gradient(90deg, #3b82f6, #a855f7)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 700, mx: "auto" }}>
        {subtitle}
      </Typography>
    </Box>
  );
}