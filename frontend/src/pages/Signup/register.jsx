import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  Box,
  Button,
  CircularProgress,
  CssBaseline,
  FormControl,
  FormLabel,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
  Stack,
  Divider,
} from "@mui/material";
import { styled } from "@mui/material/styles";

/**
 * Same design system as Login.jsx — kept identical so the two screens
 * feel like one flow, not two separately-styled pages.
 *  - Deep teal   #0F4C4C   (brand / primary actions)
 *  - Sage        #EAF3EF   (soft surfaces)
 *  - Coral       #FF7A59   (single warm accent)
 *  - Ink         #12302C   (body text on light)
 *  - Display face: Fraunces · Body/UI face: Manrope
 */

const FontImport = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Manrope:wght@400;500;600;700&display=swap');
  `}</style>
);

const PageRoot = styled(Box)({
  minHeight: "100vh",
  display: "flex",
  fontFamily: "'Manrope', sans-serif",
});

const BrandPanel = styled(Box)(({ theme }) => ({
  position: "relative",
  flex: "0 0 44%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: theme.spacing(6),
  overflow: "hidden",
  background: "linear-gradient(160deg, #0F4C4C 0%, #123B3B 55%, #0B2E2E 100%)",
  color: "#EAF3EF",
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

const FormPanel = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(4),
  background: "#FDFEFE",
}));

const FormShell = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: 400,
}));

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#F6FAF9",
    transition: "box-shadow 0.25s ease, background-color 0.25s ease",
    "& fieldset": { borderColor: "#DCEAE6" },
    "&:hover fieldset": { borderColor: "#B9D4CD" },
    "&.Mui-focused": { backgroundColor: "#FFFFFF" },
    "&.Mui-focused fieldset": { borderColor: "#FF7A59", borderWidth: "1.5px" },
  },
};

const primaryButtonSx = {
  borderRadius: "12px",
  textTransform: "none",
  fontFamily: "'Manrope', sans-serif",
  fontWeight: 700,
  fontSize: "0.95rem",
  py: 1.3,
  backgroundColor: "#0F4C4C",
  boxShadow: "none",
  transition: "transform 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease",
  "&:hover": {
    backgroundColor: "#0C3D3D",
    boxShadow: "0 10px 24px -8px rgba(15,76,76,0.55)",
    transform: "translateY(-1px)",
  },
  "&:disabled": {
    backgroundColor: "#9FC1BC",
    color: "#F1F7F5",
  },
};

const socialButtonSx = {
  borderRadius: "12px",
  textTransform: "none",
  fontFamily: "'Manrope', sans-serif",
  fontWeight: 600,
  fontSize: "0.9rem",
  color: "#12302C",
  borderColor: "#DCEAE6",
  py: 1.1,
  gap: 1,
  transition: "border-color 0.2s ease, background-color 0.2s ease",
  "&:hover": { borderColor: "#0F4C4C", backgroundColor: "#F6FAF9" },
};

// Inline marks — avoids a dependency on an icon package
const GoogleMark = () => (
  <svg width="18" height="18" viewBox="0 0 18 18">
    <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 0 0 9 18z" />
    <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.66 9c0-.59.1-1.17.29-1.7V4.97H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.03z" />
    <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.97L3.95 7.3C4.66 5.17 6.65 3.58 9 3.58z" />
  </svg>
);

const FacebookMark = () => (
  <svg width="18" height="18" viewBox="0 0 18 18">
    <path
      fill="#1877F2"
      d="M18 9a9 9 0 1 0-10.4 8.89v-6.29H5.31V9h2.29V6.99c0-2.26 1.34-3.51 3.4-3.51.99 0 2.02.18 2.02.18v2.22h-1.14c-1.12 0-1.47.7-1.47 1.42V9h2.5l-.4 2.6h-2.1v6.29A9 9 0 0 0 18 9z"
    />
  </svg>
);

const EyeIcon = ({ off }) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#5C7C76" strokeWidth="1.8">
    {off ? (
      <path
        d="M3 3l18 18M10.6 10.6a2.5 2.5 0 003.53 3.53M9.5 5.2A10.6 10.6 0 0112 5c5 0 9 4 10 7-.35 1.06-1.06 2.3-2.1 3.4M6.2 6.6C4.2 7.9 2.7 9.7 2 12c1 3 5 7 10 7 1.2 0 2.36-.22 3.42-.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="3" />
      </>
    )}
  </svg>
);

// A tiny strength read-out — purely visual, doesn't change validation logic
const PasswordHint = ({ password }) => {
  if (!password) return null;
  const score = [password.length >= 6, password.length >= 10, /[0-9]/.test(password), /[A-Z]/.test(password)].filter(
    Boolean
  ).length;
  const labels = ["Too short", "Weak", "Good", "Strong", "Strong"];
  const colors = ["#D64545", "#E08A3C", "#2F9E68", "#0F4C4C", "#0F4C4C"];
  return (
    <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mt: 0.75 }}>
      {[0, 1, 2, 3].map((i) => (
        <Box
          key={i}
          sx={{
            height: 3,
            flex: 1,
            borderRadius: 2,
            backgroundColor: i < score ? colors[score] : "#E4EEEB",
            transition: "background-color 0.3s ease",
          }}
        />
      ))}
      <Typography sx={{ fontSize: "0.72rem", color: colors[score], fontWeight: 600, whiteSpace: "nowrap", pl: 0.5 }}>
        {labels[score]}
      </Typography>
    </Stack>
  );
};

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [usernameError, setUsernameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const [usernameMessage, setUsernameMessage] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const validateInputs = () => {
    let valid = true;

    if (!username.trim()) {
      setUsernameError(true);
      setUsernameMessage("Please enter a username.");
      valid = false;
    } else {
      setUsernameError(false);
      setUsernameMessage("");
    }

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError(true);
      setEmailMessage("Please enter a valid email address.");
      valid = false;
    } else {
      setEmailError(false);
      setEmailMessage("");
    }

    if (!password || password.length < 6) {
      setPasswordError(true);
      setPasswordMessage("Password must be at least 6 characters.");
      valid = false;
    } else {
      setPasswordError(false);
      setPasswordMessage("");
    }

    return valid;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateInputs()) return;

    setFormError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const result = await register(username, email, password);
      setSuccessMessage("✓ Registration successful! Redirecting to home...");
      setLoading(false);
      if (result?.token) {
        setTimeout(() => navigate("/"), 1500);
      } else {
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (error) {
      console.error("Register error:", error);
      const serverMessage =
        error?.response?.data?.message ||
        (error?.response?.data?.errors && error.response.data.errors[0]?.msg) ||
        error?.message ||
        "Registration failed. Please try again.";
      setFormError(serverMessage);
      setLoading(false);
    }
  };

  return (
    <>
      <CssBaseline />
      <FontImport />

      <PageRoot>
        {/* Brand / atmosphere panel — hidden on small screens */}
        <BrandPanel>
          <Box
            component="svg"
            viewBox="0 0 400 400"
            sx={{
              position: "absolute",
              top: -60,
              right: -80,
              width: 420,
              height: 420,
              opacity: 0.35,
            }}
          >
            <circle cx="200" cy="200" r="170" fill="none" stroke="#FF7A59" strokeWidth="1.5" opacity="0.6" />
            <circle cx="200" cy="200" r="120" fill="none" stroke="#EAF3EF" strokeWidth="1" opacity="0.35" />
          </Box>

          <Typography
            sx={{ fontFamily: "'Fraunces', serif", fontSize: "1.4rem", letterSpacing: "0.02em", zIndex: 1 }}
          >
            Bright&nbsp;Smiles
          </Typography>

          <Box sx={{ zIndex: 1 }}>
            <Typography
              sx={{
                fontFamily: "'Fraunces', serif",
                fontSize: "2.4rem",
                lineHeight: 1.15,
                fontWeight: 500,
                mb: 2,
              }}
            >
              Join the team
              <br />
              behind every camp.
            </Typography>
            <Typography sx={{ color: "#B9D4CD", fontSize: "0.95rem", maxWidth: 340 }}>
              Create an account to start scheduling camps and tracking patients.
            </Typography>
          </Box>

          <Typography sx={{ color: "#7FA69F", fontSize: "0.8rem", zIndex: 1 }}>
            © {new Date().getFullYear()} Bright Smiles Dental Camp
          </Typography>
        </BrandPanel>

        {/* Form panel */}
        <FormPanel>
          <FormShell>
            <Typography
              sx={{
                fontFamily: "'Fraunces', serif",
                fontSize: "2rem",
                color: "#0F4C4C",
                mb: 0.5,
              }}
            >
              Create your account
            </Typography>
            <Typography sx={{ color: "#5C7C76", fontSize: "0.95rem", mb: 4 }}>
              It only takes a minute to get started.
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}
            >
              <FormControl>
                <FormLabel sx={{ fontSize: "0.85rem", color: "#12302C", mb: 0.5, fontWeight: 600 }}>
                  Username
                </FormLabel>
                <TextField
                  fullWidth
                  required
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  error={usernameError}
                  helperText={usernameMessage}
                  sx={fieldSx}
                />
              </FormControl>

              <FormControl>
                <FormLabel sx={{ fontSize: "0.85rem", color: "#12302C", mb: 0.5, fontWeight: 600 }}>
                  Email
                </FormLabel>
                <TextField
                  fullWidth
                  required
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={emailError}
                  helperText={emailMessage}
                  sx={fieldSx}
                />
              </FormControl>

              <FormControl>
                <FormLabel sx={{ fontSize: "0.85rem", color: "#12302C", mb: 0.5, fontWeight: 600 }}>
                  Password
                </FormLabel>
                <TextField
                  fullWidth
                  required
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={passwordError}
                  helperText={passwordMessage}
                  sx={fieldSx}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword((v) => !v)}
                          edge="end"
                          size="small"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          <EyeIcon off={showPassword} />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                {!passwordError && <PasswordHint password={password} />}
              </FormControl>

              {formError && (
                <Typography sx={{ color: "#D64545", fontSize: "0.85rem" }}>{formError}</Typography>
              )}

              {successMessage && (
                <Typography sx={{ color: "#1E8E5A", fontSize: "0.85rem", fontWeight: 600 }}>
                  {successMessage}
                </Typography>
              )}

              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading || successMessage !== ""}
                sx={primaryButtonSx}
              >
                {loading ? <CircularProgress size={20} sx={{ color: "#EAF3EF" }} /> : "Create account"}
              </Button>

              <Typography sx={{ textAlign: "center", fontSize: "0.9rem", color: "#5C7C76" }}>
                Already have an account?{" "}
                <Link component={NavLink} to="/login" underline="hover" sx={{ color: "#0F4C4C", fontWeight: 700 }}>
                  Log in
                </Link>
              </Typography>
            </Box>

            <Divider sx={{ my: 3, color: "#9FB8B3", fontSize: "0.8rem" }}>or continue with</Divider>

            <Stack direction="row" spacing={1.5}>
              <Button fullWidth variant="outlined" startIcon={<GoogleMark />} sx={socialButtonSx}>
                Google
              </Button>
              <Button fullWidth variant="outlined" startIcon={<FacebookMark />} sx={socialButtonSx}>
                Facebook
              </Button>
            </Stack>
          </FormShell>
        </FormPanel>
      </PageRoot>
    </>
  );
}