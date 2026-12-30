# PRISMATIC implementation report

## Changes

The application now has a graphite and navy identity, a geometric mark, a desktop sidebar
and a compact navigation rail at narrower widths. The annotation editor retains a full-width
header. The new workspace overview reads resource counts and project and task lists through
the existing core API. Resource pages, sign-in, cards, dialogs, filter surfaces and editor
chrome share the updated palette. The browser title, favicon and startup screen use PRISMATIC.

The repository retains the CVAT backend, data model, APIs, annotation implementation,
authentication and integration code. No backend migrations or new dependencies were added.

## Audit

The archive contains the Django backend under cvat, TypeScript core and data packages,
2D and 3D canvas packages, the React/Redux application under cvat-ui, serverless models,
Docker Compose deployment files and Yarn workspaces. The rebrand primarily changes the
UI header, shared SCSS, sign-in layout and resource components. The new overview uses
existing project, task and job endpoints through the core wrapper.

## Modified files

- `README.md`
- `cvat-ui/src/base.scss`
- `cvat-ui/src/components/annotation-page/standard-workspace/styles.scss`
- `cvat-ui/src/components/annotation-page/styles.scss`
- `cvat-ui/src/components/annotation-page/top-bar/left-group.tsx`
- `cvat-ui/src/components/common/cvat-logo.tsx`
- `cvat-ui/src/components/create-task-page/advanced-configuration-form.tsx`
- `cvat-ui/src/components/cvat-app.tsx`
- `cvat-ui/src/components/header/header.tsx`
- `cvat-ui/src/components/header/settings-modal/styles.scss`
- `cvat-ui/src/components/header/styles.scss`
- `cvat-ui/src/components/jobs-page/job-card.tsx`
- `cvat-ui/src/components/jobs-page/jobs-page.tsx`
- `cvat-ui/src/components/labels-editor/styles.scss`
- `cvat-ui/src/components/models-page/native-ai-agents-content.scss`
- `cvat-ui/src/components/projects-page/project-item.tsx`
- `cvat-ui/src/components/projects-page/projects-page.tsx`
- `cvat-ui/src/components/requests-page/styles.scss`
- `cvat-ui/src/components/resource-sorting-filtering/styles.scss`
- `cvat-ui/src/components/server-unavailable/server-unavailable.tsx`
- `cvat-ui/src/components/signing-common/signing-layout.tsx`
- `cvat-ui/src/components/signing-common/styles.scss`
- `cvat-ui/src/components/tasks-page/tasks-page.tsx`
- `cvat-ui/src/index.html`
- `cvat-ui/src/index.tsx`
- `cvat-ui/src/styles.scss`
- `cvat-ui/webpack.config.js`

## Created files

- `PRISMATIC-REPORT.md`
- `README.upstream.md`
- `cvat-ui/src/assets/prismatic-mark.svg`
- `cvat-ui/src/components/common/workspace-heading.tsx`
- `cvat-ui/src/components/workspace-overview/styles.scss`
- `cvat-ui/src/components/workspace-overview/workspace-overview.tsx`
- `dev/prismatic_ui_smoke.py`
- `docker-compose.prismatic.yml`

## Verification

- `python dev/prismatic_ui_smoke.py` passed. It checks the favicon, asset copy configuration,
  key routes, header variants and license presence.
- `node --check cvat-ui/webpack.config.js` passed.
- Compared the extracted source against the supplied archive. No original files were removed.
- `corepack yarn type-check` could not run because Corepack was unavailable.
- Yarn installation and the production build were not run. The package registry DNS lookup failed.
- Docker was unavailable, so service startup, browser layout, authentication, annotation,
  AI workflows and end-to-end behavior could not be verified. The underlying implementations
  were retained, but runtime compatibility remains unverified.

## Local commands

From the extracted repository root, with Docker Compose installed

```bash
docker compose -f docker-compose.yml -f docker-compose.prismatic.yml build cvat_server cvat_ui
docker compose -f docker-compose.yml -f docker-compose.prismatic.yml up -d --pull missing
docker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'
```

Open http://localhost:8080. The source backend build can be expensive. See README.md for
frontend checks and shutdown instructions.

## Limitations

No runtime screenshots are included. The screenshot section in the README describes
which views to capture after startup. Some upstream terminology remains in format names,
integration labels and attribution. Responsive behavior and contrast need verification
in a running browser, particularly in the annotation editor and on small screens.

## Attribution

Derived from CVAT Community. The original license and copyright notices are retained.
The upstream README is preserved as README.upstream.md.
