# PRISMATIC

**Computer Vision Intelligence Platform**

*See beyond the pixels.*

PRISMATIC is a branded workspace built on the open-source CVAT Community engine. The original
CVAT copyright notices and MIT license remain in this repository. PRISMATIC does not claim
ownership of the CVAT engine. See [LICENSE](LICENSE) and [upstream README](README.upstream.md).

## Overview

The workspace brings projects, tasks and jobs together with an overview of live resource counts
and links to existing resources. The annotation editor retains the upstream tools and workflows.

- Image, video, audio and 3D annotation
- Detection, segmentation and tracking workflows
- Project, task and job management
- AI-assisted annotation through supported integrations
- Organizations, authentication, cloud storage, import and export
- REST API, Python SDK and CLI

Availability depends on the configured services and upstream edition. Some integrations require
additional deployment steps. See the [CVAT documentation](https://docs.cvat.ai/docs/).

## Local setup

Install Docker Engine or Docker Desktop with Docker Compose. Use a machine with sufficient
resources for the CVAT services. Building the backend from source can take considerable time.

From the repository root, build the matching backend and branded UI:

```bash
docker compose -f docker-compose.yml -f docker-compose.prismatic.yml build cvat_server cvat_ui
docker compose -f docker-compose.yml -f docker-compose.prismatic.yml up -d --pull missing
docker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'
```

Open http://localhost:8080 and sign in. For another host, set `CVAT_HOST` before starting
Compose. The Compose project retains upstream service names and data volumes.

To stop services without deleting data:

```bash
docker compose -f docker-compose.yml -f docker-compose.prismatic.yml down
```

## Screenshots

Screenshots can be captured after signing in to a running instance. Suggested views are the
workspace overview, a project detail page and the annotation editor. No runtime screenshots
are included in this source package.

## Technology stack

- React, TypeScript, Redux, Ant Design and SCSS
- Webpack and Yarn workspaces
- Django and Django REST Framework
- PostgreSQL, Redis and the upstream worker services
- Docker Compose for local deployment

## Frontend checks

With Node.js and Corepack installed, from the repository root:

```bash
corepack enable
corepack yarn install --immutable
corepack yarn type-check
corepack yarn build:cvat-ui
python dev/prismatic_ui_smoke.py
```

For frontend development against a running backend, use `corepack yarn start:cvat-ui`.
The upstream development server targets the API at http://localhost:7000. Configure a suitable
backend or proxy for that address before using it.

## Attribution

This distribution is derived from [CVAT](https://github.com/cvat-ai/cvat), maintained by
CVAT.ai and its contributors. CVAT source files retain their original notices. Third-party
components and serverless models may have separate licenses. Consult their included terms.
The PRISMATIC identity and workspace presentation are additions to the upstream application.
