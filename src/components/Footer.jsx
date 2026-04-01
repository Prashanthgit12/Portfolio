import { Box, Container, IconButton, Stack, Typography } from "@mui/material";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <Box
      sx={{
        mt: 6,
        pt: 4,
        pb: 3,
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        background:
          "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95))",
      }}
    >
      {/* Top Gradient Line */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "3px",
          background:
            "linear-gradient(90deg, #22d3ee, #a855f7, #22d3ee)",
        }}
      />

      {/* Glow Effects */}
      <Box
        sx={{
          position: "absolute",
          top: -40,
          left: -40,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "rgba(34,211,238,0.15)",
          filter: "blur(40px)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -40,
          right: -40,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "rgba(168,85,247,0.15)",
          filter: "blur(40px)",
        }}
      />

      <Container maxWidth="lg">
        {/* Name */}
        <Typography
          variant="h6"
          sx={{
            textAlign: "center",
            fontWeight: 700,
            mb: 1,
            letterSpacing: 1,
          }}
        >
          <Box component="span" sx={{ color: "#22d3ee" }}>
            Prashanth
          </Box>{" "}
          <Box component="span" sx={{ color: "#fff" }}>
            Portfolio
          </Box>
        </Typography>

        {/* Role */}
        <Typography
          sx={{
            textAlign: "center",
            color: "rgba(255,255,255,0.6)",
            fontSize: "0.95rem",
            mb: 2,
          }}
        >
          Java Full Stack Developer
        </Typography>

        {/* Social Icons */}
        <Stack direction="row" spacing={2} justifyContent="center" mb={2}>
          <IconButton
            href="mailto:prashanth9392557522@gmail.com"
            sx={{
              color: "#22d3ee",
              background: "rgba(255,255,255,0.05)",
              "&:hover": {
                background: "rgba(34,211,238,0.15)",
                transform: "translateY(-3px)",
              },
            }}
          >
            <FaEnvelope />
          </IconButton>

          <IconButton
            href="tel:+919392557522"
            sx={{
              color: "#22d3ee",
              background: "rgba(255,255,255,0.05)",
              "&:hover": {
                background: "rgba(34,211,238,0.15)",
                transform: "translateY(-3px)",
              },
            }}
          >
            <FaPhoneAlt />
          </IconButton>

          <IconButton
            href="https://www.linkedin.com/"
            target="_blank"
            sx={{
              color: "#22d3ee",
              background: "rgba(255,255,255,0.05)",
              "&:hover": {
                background: "rgba(34,211,238,0.15)",
                transform: "translateY(-3px)",
              },
            }}
          >
            <FaLinkedin />
          </IconButton>

          <IconButton
            href="https://github.com/"
            target="_blank"
            sx={{
              color: "#22d3ee",
              background: "rgba(255,255,255,0.05)",
              "&:hover": {
                background: "rgba(34,211,238,0.15)",
                transform: "translateY(-3px)",
              },
            }}
          >
            <FaGithub />
          </IconButton>
        </Stack>

        {/* Copyright */}
        <Typography
          sx={{
            textAlign: "center",
            color: "rgba(255,255,255,0.5)",
            fontSize: "0.85rem",
          }}
        >
          © 2026 Prashanth. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}