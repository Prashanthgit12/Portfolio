import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import {
  FaCode,
  FaBlog,
  FaMotorcycle,
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
} from "react-icons/fa";

const projects = [
  {
    title: "AlgoX Online Coding Platform",
    icon: <FaCode size={30} />,
    tag: "Full Stack Project",
    desc: "A full stack online coding platform developed to help users solve programming problems and test code in multiple languages with a clean and interactive interface.",
    features: [
      "Supports Java, Python, and JavaScript",
      "Validates solutions using multiple test cases",
      "Integrated backend APIs for execution flow",
      "Responsive UI for smooth user experience",
    ],
    tech: ["React.js", "Spring Boot", "PostgreSQL", "Bootstrap", "REST APIs"],
    live: "https://algo-x-platform.vercel.app/",
    github: "https://github.com/Prashanthgit12?tab=repositories",
  },
  {
    title: "Blog Application",
    icon: <FaBlog size={30} />,
    tag: "Java Full Stack Project",
    desc: "A dynamic blog platform where users can explore content, authors can manage posts, and the application provides authentication, role handling, and modern UI design.",
    features: [
      "Authentication and authorization support",
      "CRUD operations for blogs and comments",
      "Role-based modules for admin and author",
      "Responsive and user-friendly interface",
    ],
    tech: ["React.js", "Spring Boot", "MySQL", "JWT", "Material UI"],
    live: "https://quill-hub-one.vercel.app/",
    github: "https://github.com/Prashanthgit12?tab=repositories",
  }
];

export default function Projects() {
  return (
    <Box id="projects" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionTitle
          title="Projects"
          subtitle="Here are some of the projects I have built to demonstrate my full stack development, API integration, problem solving, and responsive UI skills."
        />

        <Grid container spacing={3}>
          {projects.map((project, index) => (
            <Grid item xs={12} md={4} key={project.title}>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 + index * 0.15 }}
                viewport={{ once: true }}
                style={{ height: "100%" }}
              >
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: 5,
                    position: "relative",
                    overflow: "hidden",
                    border: "1px solid",
                    borderColor: "divider",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
                    transition: "all 0.35s ease",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(59,130,246,0.04))",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "5px",
                      background: "linear-gradient(90deg, #3b82f6, #a855f7)",
                    },
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow: "0 24px 45px rgba(59,130,246,0.18)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      p: 3,
                      pb: 2,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 62,
                        height: 62,
                        borderRadius: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "primary.main",
                        background:
                          "linear-gradient(135deg, rgba(59,130,246,0.14), rgba(168,85,247,0.14))",
                        boxShadow: "0 8px 20px rgba(59,130,246,0.15)",
                      }}
                    >
                      {project.icon}
                    </Box>

                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          display: "inline-block",
                          px: 1.4,
                          py: 0.6,
                          borderRadius: "999px",
                          color: "primary.main",
                          background: "rgba(59,130,246,0.10)",
                          fontWeight: 600,
                          mb: 1.2,
                        }}
                      >
                        {project.tag}
                      </Typography>

                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          lineHeight: 1.3,
                          mb: 1,
                        }}
                      >
                        {project.title}
                      </Typography>
                    </Box>
                  </Box>

                  <CardContent sx={{ pt: 0, px: 3, pb: 2, flexGrow: 1 }}>
                    <Typography
                      color="text.secondary"
                      sx={{
                        lineHeight: 1.8,
                        mb: 2.5,
                      }}
                    >
                      {project.desc}
                    </Typography>

                    <Stack spacing={1.2} sx={{ mb: 2.5 }}>
                      {project.features.map((feature) => (
                        <Box
                          key={feature}
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 1,
                          }}
                        >
                          <Box
                            sx={{
                              mt: "3px",
                              color: "primary.main",
                              display: "flex",
                            }}
                          >
                            <FaCheckCircle size={14} />
                          </Box>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ lineHeight: 1.7 }}
                          >
                            {feature}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>

                    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                      {project.tech.map((item) => (
                        <Chip
                          key={item}
                          label={item}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderRadius: "10px",
                            borderColor: "rgba(59,130,246,0.35)",
                            fontWeight: 500,
                            "&:hover": {
                              background:
                                "linear-gradient(90deg, rgba(59,130,246,0.18), rgba(168,85,247,0.18))",
                              borderColor: "primary.main",
                            },
                          }}
                        />
                      ))}
                    </Stack>
                  </CardContent>

                  <CardActions
                    sx={{
                      px: 3,
                      pb: 3,
                      pt: 0,
                      display: "flex",
                      gap: 1.5,
                    }}
                  >
                    <Button
                      variant="contained"
                      href={project.live}
                      target="_blank"
                      startIcon={<FaExternalLinkAlt />}
                      sx={{
                        flex: 1,
                        py: 1.1,
                        boxShadow: "0 8px 20px rgba(59,130,246,0.25)",
                      }}
                    >
                      Live Demo
                    </Button>

                    <Button
                      variant="outlined"
                      href={project.github}
                      target="_blank"
                      startIcon={<FaGithub />}
                      sx={{
                        flex: 1,
                        py: 1.1,
                      }}
                    >
                      GitHub
                    </Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}