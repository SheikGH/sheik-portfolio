# Security Notes (Static Portfolio)

## Principles

- No secrets in the repository.
- No mandatory API keys for the site to build or run.
- No visitor PII collection in v1 (no fake contact forms that store data).
- External links use `rel="noopener noreferrer"`.
- Mermaid renders with `securityLevel: "strict"`.
- JSON-LD is built from controlled TypeScript data only.

## Cloudflare Pages headers

`public/_headers` is copied into `out/` and applied by Cloudflare Pages:

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- Restrictive `Permissions-Policy`
- `Cross-Origin-Opener-Policy: same-origin`

After connecting a custom domain, keep HTTPS enforced in Cloudflare.

## Dependency hygiene

```bash
npm audit
npm outdated
```

Review and update dependencies before production releases (Phase 8+).

## CV and private details

- Do not publish confidential employer screenshots, code or infrastructure.
- Only enable CV download after the verified PDF is intentionally placed in `public/documents/`.
