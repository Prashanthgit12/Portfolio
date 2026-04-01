import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  const goToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box
      id="home"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        py: { xs: 6, md: 0 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "-60px",
          left: "-60px",
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "rgba(59,130,246,0.18)",
          filter: "blur(50px)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "-60px",
          right: "-60px",
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "rgba(168,85,247,0.18)",
          filter: "blur(50px)",
        }}
      />

      <Container maxWidth="lg">
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Chip
                label="Open to Java Full Stack Opportunities"
                color="primary"
                sx={{ mb: 3, fontWeight: 600 }}
              />

              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "2.3rem", sm: "3rem", md: "4rem" },
                  mb: 1,
                }}
              >
                Hi, I’m Prashanth
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  color: "primary.main",
                  minHeight: "55px",
                  mb: 2,
                  fontWeight: 700,
                  fontSize: { xs: "1.3rem", md: "1.7rem" },
                }}
              >
                <TypeAnimation
                  sequence={[
                    "Java Full Stack Developer",
                    1500,
                    "Spring Boot Developer",
                    1500,
                    "React Developer",
                    1500,
                  ]}
                  speed={50}
                  repeat={Infinity}
                />
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                  maxWidth: 650,
                  mb: 4,
                  fontSize: { xs: "1rem", md: "1.08rem" },
                }}
              >
                I build modern, responsive, and scalable web applications using
                Java, Spring Boot, React, MySQL, and REST APIs. I enjoy solving
                real-world problems and creating clean UI experiences.
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ mb: 3 }}
              >
                <Button
                  variant="contained"
                  size="large"
                  href="JavaFullStack_resume_prashanth (2).pdf"
                  download
                  sx={{
                    px: 3,
                    py: 1.3,
                    boxShadow: "0 10px 25px rgba(59,130,246,0.35)",
                  }}
                >
                  Download Resume
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  onClick={goToProjects}
                  sx={{ px: 3, py: 1.3 }}
                >
                  View Projects
                </Button>
              </Stack>

              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Button
                  variant="text"
                  startIcon={<FaGithub />}
                  href="https://github.com/"
                  target="_blank"
                >
                  GitHub
                </Button>
                <Button
                  variant="text"
                  startIcon={<FaLinkedin />}
                  href="https://www.linkedin.com/"
                  target="_blank"
                >
                  LinkedIn
                </Button>
                <Button
                  variant="text"
                  startIcon={<FaEnvelope />}
                  href="mailto:prashanth9392557522@gmail.com"
                >
                  Email
                </Button>
              </Stack>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    p: 1.2,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #3b82f6, #a855f7)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
                  }}
                >
                  <Avatar
                    src="prashanth1.png"
                    alt="Prashanth"
                    sx={{
                      width: { xs: 250, sm: 300, md: 360 },
                      height: { xs: 250, sm: 300, md: 360 },
                      border: "6px solid white",
                    }}
                  />
                </Box>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}