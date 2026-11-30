FROM node:24-alpine
WORKDIR /app

RUN npm install -g pnpm@12

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN apk add --no-cache git
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
RUN pnpm run build
EXPOSE 3000
CMD ["pnpm", "run", "start"]
