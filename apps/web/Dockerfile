ARG NODE_BASE_IMAGE=docker.m.daocloud.io/library/node:24-alpine
FROM ${NODE_BASE_IMAGE} AS deps

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json tsconfig.base.json ./
COPY apps/web/package.json ./apps/web/package.json
COPY apps/admin/package.json ./apps/admin/package.json
COPY packages/schemas/package.json ./packages/schemas/package.json
COPY packages/prompts/package.json ./packages/prompts/package.json
RUN npm ci

FROM deps AS build

COPY apps/web ./apps/web
COPY packages ./packages
RUN npm --workspace @teacher-copilot/web run build

FROM ${NODE_BASE_IMAGE} AS runner

WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=build /app/package.json ./package.json
COPY --from=build /app/package-lock.json ./package-lock.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/apps/web ./apps/web
COPY --from=build /app/packages ./packages

EXPOSE 3000
CMD ["npm", "--workspace", "@teacher-copilot/web", "run", "start"]
