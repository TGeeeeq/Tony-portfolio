# Deployment Notes

Target: Forpsi shared hosting (Apache), https://www.antoninfigueroa.cz, web root `/www/`.

## 1. GitHub Action (works from a phone)

`.github/workflows/deploy-forpsi.yml` builds the frontend and uploads it on every frontend change in `main`, or by hand: Actions → Deploy to Forpsi → Run workflow.

One-time setup:

1. Forpsi admin → Nastavení → Webhosting → domain → FTP tab. In the FTP access restriction allow the **United States** (GitHub runners are mostly there). See https://support.forpsi.com/kb/a4434/
2. GitHub → repository Settings → Secrets and variables → Actions → New repository secret: `FTP_PASSWORD`. Server and user name have defaults in the workflow.

First successful run: 2026-12-23, after both steps above, over verified TLS. The June 2026 runs ended with FTP 530. If it returns, check the country restriction and the password; the FTP log on the same Forpsi tab shows which it was.

Trade-off: with the USA allowed, the password alone protects FTP. Use a long unique one, or allow the country only for the time of a deploy.

The upload uses verified TLS if the server has it, then unverified TLS, then plain FTP. The weaker two print a warning.

## 2. Local

`./deploy.sh` (credentials in `.env.deploy`, git-ignored).

## 3. WebFTP

Each Action run keeps the build as the artifact `web` for 14 days. Download it and upload the contents to `/www/` through WebFTP (https://support.forpsi.com/kb/a4692). Upload `index.html` last.

## Notes

- SPA routing: `frontend/public/.htaccess` (copied into the build)
- `date-fns` pinned to `3.6.0` for `react-day-picker@8`
- Old hashed files are never deleted from the server
