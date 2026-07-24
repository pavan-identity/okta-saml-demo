const express = require("express");
const session = require("express-session");
const passport = require("passport");
const SamlStrategy = require("passport-saml").Strategy;
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// =========================
// Session Configuration
// =========================
app.use(
  session({
    secret: "okta-saml-demo-secret",
    resave: false,
    saveUninitialized: false,
  })
);

// =========================
// Passport
// =========================
app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

// =========================
// SAML Configuration
// Replace these values with
// your Okta configuration
// =========================
passport.use(
  new SamlStrategy(
    {
      entryPoint:
        "https://YOUR_OKTA_DOMAIN.okta.com/app/.../sso/saml",

      issuer:
        "https://okta-saml-demo.onrender.com",

      callbackUrl:
        "https://okta-saml-demo.onrender.com/login/callback",

      cert: `
-----BEGIN CERTIFICATE-----
PASTE_OKTA_SIGNING_CERTIFICATE_HERE
-----END CERTIFICATE-----
      `,
    },

    (profile, done) => {
      return done(null, profile);
    }
  )
);

// =========================
// Routes
// =========================

// Login Page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Redirect to Okta
app.get(
  "/login",
  passport.authenticate("saml", {
    failureRedirect: "/",
  })
);

// SAML Callback
app.post(
  "/login/callback",
  passport.authenticate("saml", {
    failureRedirect: "/",
  }),
  (req, res) => {
    res.redirect("/home");
  }
);

// Home Page
app.get("/home", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.redirect("/");
  }

  res.sendFile(path.join(__dirname, "home.html"));
});

// Logout
app.get("/logout", (req, res) => {
  req.logout(() => {
    req.session.destroy(() => {
      res.redirect("/");
    });
  });
});

// =========================
// Start Server
// =========================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});