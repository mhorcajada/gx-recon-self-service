# gx-recon Self-Service Portal

Catalog of IssueOps requests for [gx-recon](https://github.com/mhorcajada/gx-recon) reconciliation runs, published with GitHub Pages:

**https://mhorcajada.github.io/gx-recon-self-service/**

The portal is a static site. It does not run anything: each card opens a GitHub issue form in `mhorcajada/gx-recon`, where the requests are processed. That repository is private, so only its collaborators can submit requests. The site holds no data and no secrets.

## How a request works

```
Portal card ─► Issue form ─► Workflow validates the request ─► Pull request ─► Owner merge ─► Job in the cluster ─► Result in the issue
```

1. The requester opens the issue form from the portal and fills in the fields. Each form only asks for the fields of its operation.
2. The `issueops-solicitud` workflow parses the issue with [issue-ops/parser](https://github.com/issue-ops/parser), validates every field, writes `solicitudes/<issue>.json`, sets the issue title from the validated request and opens a pull request.
3. The repository owner reviews and merges the pull request. Nothing runs without that approval.
4. The `issueops-ejecutar` workflow creates the Job from the CronJob of the pair, waits for it and comments the run id, the verdict, the exit code and the log in the issue.

The procedure, the pieces and the decisions are in the gx-recon runbook (section 6.9).

## Catalog

| Category | Operation | Issue form | What it runs |
|---|---|---|---|
| Validation | Default validation | `gx-recon-validate.yml` | `validate --cutoff-lag 300` on `gx-recon`, like the daily run |
| Validation | One-day validation | `gx-recon-validate-fecha.yml` | `--date <day>` on `gx-recon`; `--since <day>T00:00:00Z --until <day+1>T00:00:00Z` on the pairs with a time window |
| Validation | Interval validation | `gx-recon-validate-intervalo.yml` | `--since --until`, ISO 8601 with zone, on the pairs with a time window |
| Validation | ID range validation | `gx-recon-validate-ids.yml` | `--id-start --id-end` on the pairs with an ID window |
| Evidence | Evidence verification | `gx-recon-verify.yml` | `verify --run-id` |
| Evidence | ID lookup | `gx-recon-lookup.yml` | `lookup --run-id --id` |
| Purge | Dry-run purge | `gx-recon-purge.yml` | `purge` in dry-run on `gx-recon`, with the run id set in `purge-request.yaml` |

A purge with `--execute` is not offered.

## Portal variants

| Path | Variant |
|---|---|
| `/` | Default portal |
| `/quironsalud` | Quirónsalud branding, in Spanish. Brand use authorized by Quirónsalud |

Each variant has its own route group under `src/app/` (`(portal)` and `(quironsalud)`) and its texts in `src/lib/brands.ts`. The Quirónsalud logo is served from `public/quironsalud/`.

## Repository layout

| Path | Content |
|---|---|
| `data/issue-ops.json` | Catalog shown by the portal |
| `schema/issueops-self-service-v1.json` | JSON Schema of the catalog |
| `schema/validate.js` | Catalog validation, run in CI before the build |
| `src/` | Next.js application (static export) |
| `.github/workflows/pages.yml` | Build and deployment to GitHub Pages |

Catalog entry fields:

| Field | Description |
|---|---|
| `name`, `description` | Card title and text |
| `description_es` | Card text in Spanish, used by the Quirónsalud variant |
| `icon` | [Lucide](https://lucide.dev/icons) icon name |
| `category` | `validation`, `evidence` or `purge` |
| `issueFormTemplate` | Issue form file in `mhorcajada/gx-recon` |
| `label` | Label applied by the issue form |
| `enabled` | `true` when a workflow processes the request |
| `approvers`, `assignees` | Kept from the upstream schema |

## Adding an operation

1. Add the issue form, its label and its processing in `mhorcajada/gx-recon`.
2. Add the entry in `data/issue-ops.json`.
3. Push to `main`. The Pages workflow validates the catalog, builds the site and deploys it.

## Local development

Requires Node.js 24.

```bash
npm ci
npm run validate:schema
npm run dev
```

`npm run build` generates the static site in `out/`. The site is served under the `/gx-recon-self-service` base path, set in `next.config.ts`.

## Credits and license

Based on [issue-ops/self-service](https://github.com/issue-ops/self-service), MIT licensed. See [LICENSE](./LICENSE).
