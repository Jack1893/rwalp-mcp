FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
RUN chmod +x /app/bin/rwalp-mcp.js
ENV RWALP_MCP_URL=https://rwalp.app/mcp
ENTRYPOINT ["node", "/app/bin/rwalp-mcp.js"]
