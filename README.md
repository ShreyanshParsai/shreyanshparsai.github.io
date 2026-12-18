# Shreyansh Parsai — Academic Portfolio

A single-page application-style portfolio with page-based navigation, designed for static hosting (e.g. Netlify).

## Pages
- Home
- About
- College
- Experience & Leadership
- Research
- Projects
- Publications (reserved for scholarly outputs)
- Certificates (a separate, expandable archive of supporting documents)
- Skills
- Contact (contact information only)

## Deploy
Extract the ZIP and deploy the complete folder to Netlify. Keep `index.html`, `hero-photo.png`, and the `certificates/` folder together so relative document links continue to work.

## Add a certificate
Place the PDF or image in `certificates/`, then add a matching credential card to the Certificates page in `index.html`. Follow `CERTIFICATES_README.txt` for the exact markup. The IIT Indore internship certificate is already linked. The Google Student Ambassador certificate card is prepared and awaits the actual certificate file.

## Add a publication
Add a new publication card inside the `.publication-list` container on the Publications page. That page is intentionally kept separate from certificates so it can grow as new papers and articles are published.
