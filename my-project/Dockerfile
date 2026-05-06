# syntax=docker/dockerfile:1

ARG NODE_VERSION=22.14.0
FROM node:${NODE_VERSION}-alpine

# 1. CHANGE: Set to development so devDependencies are installed
ENV NODE_ENV development

WORKDIR /usr/src/app

# 2. FIX: Remove --omit=dev so Vite and plugins are actually installed
RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci

# 3. FIX PERMISSIONS: Ensure the 'node' user owns the directory 
# before switching users to avoid the EACCES error.
RUN chown -R node:node /usr/src/app

USER node

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]