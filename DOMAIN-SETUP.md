# chancedatingapp.pl -> Chance website (GitHub Pages)

Why separate repo: GitHub Pages custom domain is per-site. Adding CNAME to
Chance2 root would make chancedatingapp.pl/ serve the old root backup app,
not /website/. This repo contains only the website at root, so domain root
= website. Chance2 root/v1/v2 untouched.

## GitHub (browser, signed in as sarkorbekshamshiddinov)
1. Repo: chance-website (public), branch main, files in this folder.
2. Settings -> Pages -> Build and deployment: Deploy from a branch, main, / (root).
3. Custom domain: chancedatingapp.pl -> Save (CNAME file already present).
4. After DNS check passes and certificate is issued: Enforce HTTPS.

## OVH DNS (Web Cloud -> Domains -> chancedatingapp.pl -> DNS zone)
Delete/replace default parking A/AAAA/CNAME records for @ and www first.
Add:
  @    A     185.199.108.153
  @    A     185.199.109.153
  @    A     185.199.110.153
  @    A     185.199.111.153
  @    AAAA  2606:50c0:8000::153
  @    AAAA  2606:50c0:8001::153
  @    AAAA  2606:50c0:8002::153
  @    AAAA  2606:50c0:8003::153
  www  CNAME sarkorbekshamshiddinov.github.io.
TTL: default/3600. Do not touch MX/TXT records needed later for email;
add email records separately when branded email is set up.

## Verify
- dig +short chancedatingapp.pl -> four 185.199.*.153
- dig +short www.chancedatingapp.pl -> sarkorbekshamshiddinov.github.io
- https://chancedatingapp.pl/ = website, https://www.chancedatingapp.pl/ redirects to apex
- Chance2 root, /v1/, /v2/?v=44, /website/ still HTTP 200
DNS can take up to 24h; certificate after DNS resolves.
