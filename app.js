const express = require("express");
const session = require("express-session");
const passport = require("passport");
const SamlStrategy = require("passport-saml").Strategy;
const path = require("path");

const app = express();
app.set("trust proxy", 1);
app.use(express.urlencoded({ extended: true }));
const PORT = process.env.PORT || 3000;
app.use((req, res, next) => {
  console.log("================================");
  console.log(req.method, req.url);
  console.log("Body:", Object.keys(req.body || {}));
  console.log("================================");
  next();
});
// =========================
// Session Configuration
// =========================
app.use(
  session({
    secret: "okta-saml-demo-secret",
    resave: false,
    saveUninitialized: false,
  }),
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
        "https://trial-4058175.okta.com/app/trial-4058175_samldemo_1/exk16ftdqarZi2WzU698/sso/saml",

      issuer: "https://okta-saml-demo.onrender.com",

      callbackUrl: "https://okta-saml-demo.onrender.com/login/callback",

      cert: `
-----BEGIN CERTIFICATE-----
MIIDqjCCApKgAwIBAgIGAaAEEruTMA0GCSqGSIb3DQEBCwUAMIGVMQswCQYDVQQGEwJVUzETMBEG A1UECAwKQ2FsaWZvcm5pYTEWMBQGA1UEBwwNU2FuIEZyYW5jaXNjbzENMAsGA1UECgwET2t0YTEU MBIGA1UECwwLU1NPUHJvdmlkZXIxFjAUBgNVBAMMDXRyaWFsLTQwNTgxNzUxHDAaBgkqhkiG9w0B CQEWDWluZm9Ab2t0YS5jb20wHhcNMjYwODE1MDYxNzUxWhcNMzYwODE1MDYxODUxWjCBlTELMAkG A1UEBhMCVVMxEzARBgNVBAgMCkNhbGlmb3JuaWExFjAUBgNVBAcMDVNhbiBGcmFuY2lzY28xDTAL BgNVBAoMBE9rdGExFDASBgNVBAsMC1NTT1Byb3ZpZGVyMRYwFAYDVQQDDA10cmlhbC00MDU4MTc1 MRwwGgYJKoZIhvcNAQkBFg1pbmZvQG9rdGEuY29tMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIB CgKCAQEAk1hNL/6n8Z2eDv5M0gh+nAra9CtKf5vlzKSLARBqAMrSNg73jkqRssGP3Raf8vliwf7h fg88jK5IIpaqat8/T+PShiBsJIe2+0K0kxNkAkir05Kvd7BWesRPkg8USTuTG5lUWmcg6GmCrGDt wu46GYZt0LddZW6cs3F95+BMKzDSiBFx7y4gsK1HcSfoNTD7xPC5cIMvYrgzspbN5HGpYKItAEYO pC7jdUu2ndNSsXw918wxCEzzz5pGC0pGyt2TZi15FxDxpBXC/Yq7f/GXVLlo5gwwd19/02q3HbyH oAwkoq7QuuOg3/67x90J8OZVn3v2BAI2kOxZzyxS53QoYwIDAQABMA0GCSqGSIb3DQEBCwUAA4IB AQAUFR47qa4arRy6rAl1XL6iBsaykxHu9LOvkQJT9LnuRwzax+QUYCLhbem2bUqGMRdfktQgViUz FQSS8uajjxQoEOudjljSP+mIIvqQ+P8DYJcDuO/Q3fh3c0bAPtEBHslz1d7pwR1rC6Pt9SXuuxtX 2110r+rKdJPbZPe0AnRrfcXyq3/4ZE4dCokOdT0qgNzWIAYG3jgCc3ILUcS6SmNfl4tPedy4Dkw3 CI1pQwqjfMZSyTrRVkXJH/DLnHJMbcJkiTneSaM5EIwJkoSGLPl+/VvyJ+jNOitLYSPDj7JFfBj/ 7y7oLrMSRe/Kgn+tppMIkXVwNZdv7bflcuXII6R/
-----END CERTIFICATE-----
      `,
    },

    (profile, done) => {
      return done(null, profile);
    },
  ),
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
  }),
);

// SAML Callback
app.post("/login/callback", (req, res, next) => {
  console.log("Callback reached");
  console.log(req.body);

  passport.authenticate("saml", (err, user, info) => {
    if (err) {
      console.error("SAML Error:", err);
      return res.status(500).send(err.message);
    }

    if (!user) {
      console.error("Authentication Failed:", info);
      return res.status(401).send(info);
    }

    req.logIn(user, (err) => {
      if (err) {
        console.error(err);
        return res.status(500).send(err.message);
      }

      console.log("Login Success");
      res.redirect("/home");
    });
  })(req, res, next);
});

// Home Page
app.get("/home", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.redirect("/");
  }

  res.sendFile(path.join(__dirname, "home.html"));
});
app.get("/api/user", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({
      error: "Not authenticated",
    });
  }

  res.json(req.user);
});
// Logout
app.get("/logout", (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);

    req.session.destroy(() => {
      res.clearCookie("connect.sid");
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
