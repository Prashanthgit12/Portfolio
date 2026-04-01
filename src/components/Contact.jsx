import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <Box id="contact" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionTitle
          title="Contact"
          subtitle="I’m open to internships, entry-level Java Full Stack roles, and exciting project opportunities."
        />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <Paper
            sx={{
              position: "relative",
              overflow: "hidden",
              p: { xs: 3, sm: 4, md: 5 },
              borderRadius: "28px",
              border: "1px solid",
              borderColor: "rgba(255,255,255,0.08)",
              background:
                "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95))",
              boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
            }}
          >
            {/* background glow */}
            <Box
              sx={{
                position: "absolute",
                top: -60,
                left: -60,
                width: 180,
                height: 180,
                borderRadius: "50%",
                background: "rgba(59,130,246,0.16)",
                filter: "blur(45px)",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: -60,
                right: -60,
                width: 180,
                height: 180,
                borderRadius: "50%",
                background: "rgba(168,85,247,0.18)",
                filter: "blur(45px)",
              }}
            />

            <Grid container spacing={4} alignItems="center" sx={{ position: "relative", zIndex: 2 }}>
              {/* Left Side */}
              <Grid item xs={12} md={5}>
                <Typography
                  variant="h4"
                  sx={{
                    color: "#fff",
                    fontWeight: 700,
                    mb: 2,
                    fontSize: { xs: "1.8rem", md: "2.4rem" },
                    lineHeight: 1.2,
                  }}
                >
                  Let’s Connect
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.72)",
                    lineHeight: 1.9,
                    mb: 3,
                    maxWidth: 420,
                  }}
                >
                  I am actively looking for opportunities where I can contribute
                  my skills in Java, Spring Boot, React, REST APIs, and modern
                  web development while continuing to learn and grow as a full
                  stack developer.
                </Typography>

                <Box
                  sx={{
                    display: "inline-block",
                    px: 2,
                    py: 1,
                    borderRadius: "999px",
                    background: "rgba(59,130,246,0.14)",
                    color: "#93c5fd",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    border: "1px solid rgba(59,130,246,0.2)",
                  }}
                >
                  Available for Work
                </Box>
              </Grid>

              {/* Right Side */}
              <Grid item xs={12} md={7}>
                <Stack spacing={2}>
                  <Button
                    variant="outlined"
                    startIcon={<FaEnvelope />}
                    href="mailto:prashanth9392557522@gmail.com"
                    sx={{
                      justifyContent: "flex-start",
                      py: 1.6,
                      px: 2,
                      borderRadius: "16px",
                      color: "#fff",
                      borderColor: "rgba(255,255,255,0.12)",
                      background: "rgba(255,255,255,0.04)",
                      fontWeight: 500,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#60a5fa",
                        background: "rgba(59,130,246,0.10)",
                        transform: "translateX(6px)",
                      },
                    }}
                  >
                    prashanth9392557522@gmail.com
                  </Button>

                  <Button
                    variant="outlined"
                    startIcon={<FaPhoneAlt />}
                    href="tel:+919392557522"
                    sx={{
                      justifyContent: "flex-start",
                      py: 1.6,
                      px: 2,
                      borderRadius: "16px",
                      color: "#fff",
                      borderColor: "rgba(255,255,255,0.12)",
                      background: "rgba(255,255,255,0.04)",
                      fontWeight: 500,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#60a5fa",
                        background: "rgba(59,130,246,0.10)",
                        transform: "translateX(6px)",
                      },
                    }}
                  >
                    +91 9392557522
                  </Button>

                  <Button
                    variant="outlined"
                    startIcon={<FaLinkedin />}
                    href="https://www.linkedin.com/"
                    target="_blank"
                    sx={{
                      justifyContent: "flex-start",
                      py: 1.6,
                      px: 2,
                      borderRadius: "16px",
                      color: "#fff",
                      borderColor: "rgba(255,255,255,0.12)",
                      background: "rgba(255,255,255,0.04)",
                      fontWeight: 500,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#60a5fa",
                        background: "rgba(59,130,246,0.10)",
                        transform: "translateX(6px)",
                      },
                    }}
                  >
                    LinkedIn Profile
                  </Button>

                  <Button
                    variant="outlined"
                    startIcon={<FaGithub />}
                    href="https://github.com/"
                    target="_blank"
                    sx={{
                      justifyContent: "flex-start",
                      py: 1.6,
                      px: 2,
                      borderRadius: "16px",
                      color: "#fff",
                      borderColor: "rgba(255,255,255,0.12)",
                      background: "rgba(255,255,255,0.04)",
                      fontWeight: 500,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#60a5fa",
                        background: "rgba(59,130,246,0.10)",
                        transform: "translateX(6px)",
                      },
                    }}
                  >
                    GitHub Profile
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}