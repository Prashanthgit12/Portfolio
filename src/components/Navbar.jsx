import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  Divider,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { DarkMode, LightMode, Menu } from "@mui/icons-material";
import { useState } from "react";

export default function Navbar({ mode, setMode }) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const navItems = ["home", "about", "education", "skills", "projects", "contact"];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const toggleTheme = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: "transparent",
          boxShadow: "none",
          pt: 1.5,
        }}
      >
        <Toolbar
          sx={{
            maxWidth: "1200px",
            width: "calc(100% - 24px)",
            mx: "auto",
            minHeight: "74px",
            px: { xs: 2, md: 3 },
            borderRadius: "20px",
            justifyContent: "space-between",
            background:
              mode === "dark"
                ? "rgba(15,23,42,0.72)"
                : "rgba(255,255,255,0.75)",
            backdropFilter: "blur(16px)",
            border: "1px solid",
            borderColor:
              mode === "dark"
                ? "rgba(255,255,255,0.08)"
                : "rgba(15,23,42,0.08)",
            boxShadow:
              mode === "dark"
                ? "0 10px 30px rgba(0,0,0,0.22)"
                : "0 10px 30px rgba(15,23,42,0.08)",
          }}
        >
          {/* Brand */}
          <Box
            onClick={() => scrollToSection("home")}
            sx={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 1,
              userSelect: "none",
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "1rem",
                color: "#fff",
                background: "linear-gradient(135deg, #22d3ee, #a855f7)",
                boxShadow: "0 8px 20px rgba(34,211,238,0.25)",
              }}
            >
              P
            </Box>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                letterSpacing: 0.3,
                background: "linear-gradient(90deg, #22d3ee, #a855f7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Prashanth
            </Typography>
          </Box>

          {/* Mobile */}
          {isMobile ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                onClick={toggleTheme}
                sx={{
                  color: "text.primary",
                  background:
                    mode === "dark"
                      ? "rgba(255,255,255,0.05)"
                      : "rgba(15,23,42,0.05)",
                  border: "1px solid",
                  borderColor:
                    mode === "dark"
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(15,23,42,0.08)",
                  "&:hover": {
                    background:
                      mode === "dark"
                        ? "rgba(34,211,238,0.12)"
                        : "rgba(34,211,238,0.10)",
                  },
                }}
              >
                {mode === "dark" ? <LightMode /> : <DarkMode />}
              </IconButton>

              <IconButton
                onClick={() => setOpen(true)}
                sx={{
                  color: "text.primary",
                  background:
                    mode === "dark"
                      ? "rgba(255,255,255,0.05)"
                      : "rgba(15,23,42,0.05)",
                  border: "1px solid",
                  borderColor:
                    mode === "dark"
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(15,23,42,0.08)",
                  "&:hover": {
                    background:
                      mode === "dark"
                        ? "rgba(34,211,238,0.12)"
                        : "rgba(34,211,238,0.10)",
                  },
                }}
              >
                <Menu />
              </IconButton>
            </Box>
          ) : (
            /* Desktop */
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
              {navItems.map((item) => {
                const isContact = item === "contact";

                return (
                  <Button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    sx={{
                      px: isContact ? 2.2 : 1.4,
                      py: 1,
                      minWidth: "auto",
                      borderRadius: isContact ? "999px" : "12px",
                      color: isContact ? "#08111f" : "text.primary",
                      fontWeight: 600,
                      textTransform: "none",
                      fontSize: "0.95rem",
                      position: "relative",
                      background: isContact
                        ? "linear-gradient(90deg, #22d3ee, #67e8f9)"
                        : "transparent",
                      boxShadow: isContact
                        ? "0 8px 20px rgba(34,211,238,0.22)"
                        : "none",
                      "&:hover": {
                        background: isContact
                          ? "linear-gradient(90deg, #67e8f9, #22d3ee)"
                          : mode === "dark"
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(15,23,42,0.05)",
                      },
                      "&::after": !isContact
                        ? {
                            content: '""',
                            position: "absolute",
                            left: "12px",
                            right: "12px",
                            bottom: "6px",
                            height: "2px",
                            borderRadius: "999px",
                            background: "linear-gradient(90deg, #22d3ee, #a855f7)",
                            transform: "scaleX(0)",
                            transformOrigin: "center",
                            transition: "transform 0.3s ease",
                          }
                        : {},
                      "&:hover::after": !isContact
                        ? {
                            transform: "scaleX(1)",
                          }
                        : {},
                    }}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Button>
                );
              })}

              <IconButton
                onClick={toggleTheme}
                sx={{
                  ml: 0.5,
                  color: "text.primary",
                  background:
                    mode === "dark"
                      ? "rgba(255,255,255,0.05)"
                      : "rgba(15,23,42,0.05)",
                  border: "1px solid",
                  borderColor:
                    mode === "dark"
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(15,23,42,0.08)",
                  "&:hover": {
                    background:
                      mode === "dark"
                        ? "rgba(34,211,238,0.12)"
                        : "rgba(34,211,238,0.10)",
                    transform: "rotate(12deg)",
                  },
                }}
              >
                {mode === "dark" ? <LightMode /> : <DarkMode />}
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            p: 2,
            background:
              mode === "dark"
                ? "linear-gradient(180deg, #0f172a, #1e293b)"
                : "linear-gradient(180deg, #ffffff, #f8fafc)",
            color: "text.primary",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 1,
            py: 1,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              background: "linear-gradient(90deg, #22d3ee, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Menu
          </Typography>

          <IconButton onClick={toggleTheme} sx={{ color: "text.primary" }}>
            {mode === "dark" ? <LightMode /> : <DarkMode />}
          </IconButton>
        </Box>

        <Divider sx={{ my: 1.5, borderColor: "rgba(255,255,255,0.08)" }} />

        <List sx={{ pt: 1 }}>
          {navItems.map((item) => (
            <ListItemButton
              key={item}
              onClick={() => scrollToSection(item)}
              sx={{
                borderRadius: "14px",
                mb: 1,
                py: 1.2,
                "&:hover": {
                  background:
                    mode === "dark"
                      ? "rgba(34,211,238,0.10)"
                      : "rgba(34,211,238,0.08)",
                },
              }}
            >
              <ListItemText
                primary={item.charAt(0).toUpperCase() + item.slice(1)}
                primaryTypographyProps={{
                  fontWeight: 600,
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}