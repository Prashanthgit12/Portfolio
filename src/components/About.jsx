import { Box, Button, Container, Grid, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          {/* LEFT IMAGE */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: { xs: "center", md: "flex-start" },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: { xs: 250, sm: 290, md: 330 },
                    height: { xs: 250, sm: 290, md: 330 },
                    borderRadius: "50%",
                    p: "6px",
                    background:
                      "linear-gradient(135deg, #22d3ee, #a855f7, #22d3ee)",
                    boxShadow:
                      "0 0 20px rgba(34,211,238,0.55), 0 0 35px rgba(168,85,247,0.45)",
                  }}
                >
                  {/* outer glow */}
                  <Box
                    sx={{
                      position: "absolute",
                      inset: -18,
                      borderRadius: "50%",
                      background:
                        "radial-gradient(circle, rgba(34,211,238,0.22), rgba(168,85,247,0.18), transparent 70%)",
                      filter: "blur(18px)",
                      zIndex: 0,
                    }}
                  />

                  {/* image */}
                  <Box
                    component="img"
                    src="prashanth1.png"
                    alt="Prashanth"
                    sx={{
                      position: "relative",
                      zIndex: 2,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "50%",
                      border: "5px solid rgba(255,255,255,0.9)",
                      display: "block",
                      backgroundColor: "#111827",
                    }}
                  />
                </Box>
              </Box>
            </motion.div>
          </Grid>

          {/* RIGHT CONTENT */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  mb: 1,
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                }}
              >
                About
                <Box component="span" sx={{ color: "#22d3ee" }}>
                  Me
                </Box>
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  mb: 2.5,
                  fontSize: { xs: "1.2rem", md: "1.5rem" },
                }}
              >
                Java Full Stack Developer!
              </Typography>

              <Typography
                color="text.secondary"
                sx={{
                  lineHeight: 1.95,
                  fontSize: { xs: "0.98rem", md: "1.02rem" },
                  maxWidth: 720,
                  textAlign: "justify",
                }}
              >
                I am a passionate Java Full Stack Developer with hands-on
                experience in building responsive and scalable web applications.
                My core skills include Java, Spring Boot, React.js, MySQL, REST
                APIs, JWT Authentication, Bootstrap, and Material UI.
                <br />
                <br />
                I have developed real-time projects such as an online coding
                platform, blog application, and landing page projects, focusing
                on clean UI design, efficient backend integration, and smooth
                user experience.
                <br />
                <br />
                I enjoy solving real-world problems, learning modern
                technologies, and building applications that are both visually
                appealing and functionally strong. My goal is to grow as a
                professional developer while contributing to impactful software
                solutions.
              </Typography>

              <Button
                variant="contained"
                sx={{
                  mt: 4,
                  px: 4,
                  py: 1.3,
                  borderRadius: "999px",
                  fontWeight: 700,
                  background: "linear-gradient(90deg, #22d3ee, #06b6d4)",
                  color: "#082f49",
                  boxShadow: "0 0 18px rgba(34,211,238,0.45)",
                  "&:hover": {
                    background: "linear-gradient(90deg, #67e8f9, #22d3ee)",
                    boxShadow: "0 0 24px rgba(34,211,238,0.6)",
                  },
                }}
              >
                More About Me
              </Button>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}