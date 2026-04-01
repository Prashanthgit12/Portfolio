import { Box, Container, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";

const educationData = [
  {
    title: "B.Tech",
    subtitle: "Computer Science and Engineering",
    institute: "Sree Vidyanikethan Engineering College, Tirupati",
    year: "2021 - 2025",
    score: "CGPA: 9.1/10",
    icon: "🎓",
  },
  {
    title: "Intermediate",
    subtitle: "MPC",
    institute: "Sri Chaitanya Junior College, Kadapa",
    year: "2019 - 2021",
    score: "Percentage: 96%",
    icon: "📘",
  },
  {
    title: "School",
    subtitle: "SSC",
    institute: "Vishnu Vidya Mandir High School, Kadapa",
    year: "2018 - 2019",
    score: "GPA: 9.5/10",
    icon: "🏫",
  },
];

export default function Education() {
  return (
    <Box
      id="education"
      sx={{
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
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
                Education
              </Box>
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                maxWidth: 760,
                mx: "auto",
                lineHeight: 1.8,
                fontSize: { xs: "0.96rem", md: "1rem" },
              }}
            >
              My academic journey reflects consistency, strong fundamentals, and
              dedication toward learning, problem solving, and growth in full
              stack development.
            </Typography>
          </Box>
        </motion.div>

        {/* FORCE 3 COLUMNS */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(3, minmax(0, 1fr))",
            },
            gap: 3,
            alignItems: "stretch",
          }}
        >
          {educationData.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 + index * 0.15 }}
              viewport={{ once: true }}
              style={{ height: "100%" }}
            >
              <Paper
                sx={{
                  height: "100%",
                  minHeight: 300,
                  p: 3.2,
                  borderRadius: "28px",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  border: "1px solid",
                  borderColor: "rgba(255,255,255,0.08)",
                  background:
                    "linear-gradient(135deg, rgba(15,23,42,0.96), rgba(30,41,59,0.96))",
                  boxShadow: "0 16px 40px rgba(0,0,0,0.24)",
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
                    boxShadow: "0 24px 55px rgba(34,211,238,0.16)",
                  },
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: -30,
                    right: -30,
                    width: 110,
                    height: 110,
                    borderRadius: "50%",
                    background: "rgba(34,211,238,0.08)",
                    filter: "blur(30px)",
                  }}
                />

                <Box
                  sx={{
                    width: 58,
                    height: 58,
                    borderRadius: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.7rem",
                    mb: 2,
                    background:
                      "linear-gradient(135deg, rgba(34,211,238,0.14), rgba(168,85,247,0.14))",
                    boxShadow: "0 10px 25px rgba(34,211,238,0.12)",
                    position: "relative",
                    zIndex: 2,
                  }}
                >
                  {item.icon}
                </Box>

                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    mb: 1,
                    color: "#fff",
                    fontSize: { xs: "1.8rem", md: "1.9rem" },
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    color: "#22d3ee",
                    fontWeight: 700,
                    mb: 1.8,
                    minHeight: 48,
                    fontSize: "1rem",
                    lineHeight: 1.45,
                  }}
                >
                  {item.subtitle}
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.75)",
                    lineHeight: 1.8,
                    mb: 1.4,
                    flexGrow: 1,
                    fontSize: "0.98rem",
                  }}
                >
                  {item.institute}
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.65)",
                    fontWeight: 600,
                    mb: 0.8,
                    fontSize: "0.98rem",
                  }}
                >
                  {item.year}
                </Typography>

                <Typography
                  sx={{
                    color: "#e2e8f0",
                    fontWeight: 800,
                    fontSize: "1rem",
                  }}
                >
                  {item.score}
                </Typography>
              </Paper>
            </motion.div>
          ))}
        </Box>

        {/* Certification */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}
          viewport={{ once: true }}
        >
          <Paper
            sx={{
              mt: 4,
              p: { xs: 3, md: 4 },
              borderRadius: "28px",
              position: "relative",
              overflow: "hidden",
              border: "1px solid",
              borderColor: "rgba(255,255,255,0.08)",
              background:
                "linear-gradient(135deg, rgba(15,23,42,0.96), rgba(30,41,59,0.96))",
              boxShadow: "0 16px 40px rgba(0,0,0,0.24)",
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
            }}
          >
            <Box
              sx={{
                position: "absolute",
                bottom: -30,
                right: -30,
                width: 140,
                height: 140,
                borderRadius: "50%",
                background: "rgba(168,85,247,0.08)",
                filter: "blur(35px)",
              }}
            />

            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 1.5,
                color: "#fff",
                fontSize: { xs: "1.6rem", md: "2rem" },
              }}
            >
              Certification
            </Typography>

            <Typography
              sx={{
                color: "#22d3ee",
                fontWeight: 700,
                mb: 1.2,
                fontSize: "1.08rem",
              }}
            >
              Java Full Stack Developer Certification
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,0.72)",
                lineHeight: 1.9,
                maxWidth: "1000px",
                fontSize: "1rem",
              }}
            >
              Completed professional training at Elearn Infotech, Hyderabad,
              with hands-on experience in Java, Spring Boot, React.js, MySQL,
              REST APIs, JWT Authentication, Git, GitHub, Docker, and deployment
              workflows. This training strengthened both my frontend and backend
              development skills through real-time project building.
            </Typography>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}