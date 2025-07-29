FROM node:lts-alpine3.19 as builder

WORKDIR /app

COPY .. .
COPY ./cicd/.npmrc ./
RUN yarn


RUN yarn build

FROM node:lts-alpine3.19 as runner

WORKDIR /app

# Copy the build output from the builder stage
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/public ./public

ENV NODE_ENV production

EXPOSE 80

CMD ["npx", "next", "start", "-p", "80"]
