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
        "https://trial-5540833.okta.com/app/trial-5540833_livesamldemoapp_1/exk15klq2oear16C8698/sso/saml",

      issuer: "https://okta-saml-demo.onrender.com",

      callbackUrl: "https://okta-saml-demo.onrender.com/login/callback",

      cert: `
-----BEGIN CERTIFICATE-----
MIIDqjCCApKgAwIBAgIGAZ+T1SFnMA0GCSqGSIb3DQEBCwUAMIGVMQswCQYDVQQGEwJVUzETMBEG
A1UECAwKQ2FsaWZvcm5pYTEWMBQGA1UEBwwNU2FuIEZyYW5jaXNjbzENMAsGA1UECgwET2t0YTEU
MBIGA1UECwwLU1NPUHJvdmlkZXIxFjAUBgNVBAMMDXRyaWFsLTU1NDA4MzMxHDAaBgkqhkiG9w0B
CQEWDWluZm9Ab2t0YS5jb20wHhcNMjYwNzI0MTExMzA2WhcNMzYwNzI0MTExNDA2WjCBlTELMAkG
A1UEBhMCVVMxEzARBgNVBAgMCkNhbGlmb3JuaWExFjAUBgNVBAcMDVNhbiBGcmFuY2lzY28xDTAL
BgNVBAoMBE9rdGExFDASBgNVBAsMC1NTT1Byb3ZpZGVyMRYwFAYDVQQDDA10cmlhbC01NTQwODMz
MRwwGgYJKoZIhvcNAQkBFg1pbmZvQG9rdGEuY29tMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIB
CgKCAQEAv3RFJDUwgw0DCD4U2VYDOSP034YfNnsNL5IrdH0RmEpkylaPPZracxUnrmP4M3d+TGRQ
qfmQxc04VC88RKonXcVkL31HPVLCFzfTQ/Ghow/umhZyALWJGbGjPtaIolhf6sUmNcfWjMpB4mvg
a4UI4c3pqjX9ZdxtRZyOI2AEie9IL7/KlBiUededD5rsmzCpGImEpAj50qz9rPTqHIe+t/Ry4eaO
fQH0LzZiSF/JRMUXWqEXoMES8jg6pgp4/shwnWwOWWSQRFPs1+BwC5skBV6QVoDjVw+EE0tRf3mC
nQl4z0B+5HiSei2iJDgntFtSr9OWAMzwmRHn1qGQG1+pzQIDAQABMA0GCSqGSIb3DQEBCwUAA4IB
AQBkl5NE0SL7Lw+U2905CIKBC8XrKSHKq5IVsWGHoiNuKnl0A8/Ac9BQBtnOr0/mHy1DzEVnchKY
Kqhb6hu4yVXCD0HN1008cEIgS9oBDPQlc12SxPSIJgxwiBe7ENRyzu6AvhTUVR3x/RQ1P+S3+Rpf
S/8CFe4ZgVVRqYhERA/8Dd9+xCSZPqLgtM1ihhHvYH6psCLKPrUtk/DgSdBZ3tsji1Y14AtJPTf2
xi04hu5JBDercQx2v43UxhFq3qbBnz7mq2JZp06W1Fkb3Mh+12zCqq5YRBxhk8490gOxf04z0WjH
0OIGOYClF3IvAwpP2YyjaHX5HqfdeYX/+e/G6eUu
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

      res.redirect("https://trial-5540833.okta.com/login/signout");
    });
  });
});

// =========================
// Start Server
// =========================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
