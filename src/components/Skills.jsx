import {
  Box,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import { FaReact, FaDatabase } from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend",
    icon: <FaReact size={30} />,
    items: ["React.js", "JavaScript", "CSS3", "Bootstrap", "Material UI"],
  },
  {
    title: "Backend",
    icon: <SiSpringboot size={30} />,
    items: ["Java", "Spring Boot", "REST APIs", "JWT Authentication"],
  },
  {
    title: "Database & Tools",
    icon: <FaDatabase size={30} />,
    items: ["PostgreSQL", "Git", "GitHub", "Docker", "Postman"],
  },
];

export default function Skills() {
  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                mb: 1,
                fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
              }}
            >
              My
              <Box component="span" sx={{ color: "#22d3ee", ml: 1 }}>
                Skills
              </Box>
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                maxWidth: 720,
                mx: "auto",
                lineHeight: 1.8,
                fontSize: { xs: "0.96rem", md: "1rem" },
              }}
            >
              Technologies and tools I use to build modern, scalable, and
              user-friendly full stack web applications.
            </Typography>
          </Box>
        </motion.div>

        {/* Cards */}
        <Grid container spacing={3}>
          {skillGroups.map((group, index) => (
            <Grid item xs={12} md={4} key={group.title}>
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 + index * 0.15 }}
                viewport={{ once: true }}
                style={{ height: "100%" }}
              >
                <Paper
                  sx={{
                    height: "100%",
                    p: 3.5,
                    borderRadius: "26px",
                    position: "relative",
                    overflow: "hidden",
                    border: "1px solid",
                    borderColor: "rgba(255,255,255,0.08)",
                    background:
                      "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95))",
                    boxShadow: "0 16px 40px rgba(0,0,0,0.22)",
                    transition: "all 0.35s ease",
                    "&:before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "5px",
                      background:
                        "linear-gradient(90deg, #22d3ee, #a855f7, #22d3ee)",
                    },
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow: "0 22px 50px rgba(34,211,238,0.14)",
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    sx={{ mb: 3 }}
                  >
                    <Box
                      sx={{
                        width: 62,
                        height: 62,
                        borderRadius: "18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#22d3ee",
                        background:
                          "linear-gradient(135deg, rgba(34,211,238,0.14), rgba(168,85,247,0.14))",
                        boxShadow: "0 10px 25px rgba(34,211,238,0.12)",
                        flexShrink: 0,
                      }}
                    >
                      {group.icon}
                    </Box>

                    <Box>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          color: "#fff",
                          lineHeight: 1.2,
                        }}
                      >
                        {group.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "rgba(255,255,255,0.62)",
                          fontSize: "0.92rem",
                          mt: 0.5,
                        }}
                      >
                        Core technologies
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={1.2}
                    useFlexGap
                    flexWrap="wrap"
                  >
                    {group.items.map((item) => (
                      <Chip
                        key={item}
                        label={item}
                        variant="outlined"
                        sx={{
                          mb: 1,
                          px: 0.8,
                          py: 0.5,
                          height: "auto",
                          color: "#e2e8f0",
                          fontWeight: 500,
                          borderRadius: "12px",
                          borderColor: "rgba(34,211,238,0.28)",
                          background: "rgba(255,255,255,0.03)",
                          "& .MuiChip-label": {
                            px: 1,
                            py: 0.8,
                          },
                          transition: "all 0.3s ease",
                          "&:hover": {
                            background:
                              "linear-gradient(90deg, rgba(34,211,238,0.12), rgba(168,85,247,0.12))",
                            borderColor: "#22d3ee",
                            color: "#fff",
                            transform: "translateY(-2px)",
                          },
                        }}
                      />
                    ))}
                  </Stack>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}