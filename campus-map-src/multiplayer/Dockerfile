FROM node:24-slim
WORKDIR /app
COPY server.mjs ./server.mjs
ENV PORT=8080 CAMPUS_DB=/data/campus.sqlite
VOLUME ["/data"]
EXPOSE 8080
USER node
CMD ["node","server.mjs"]
