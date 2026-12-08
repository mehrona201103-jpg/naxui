# NAX-UI — Railway ready static server
FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev

COPY index.html ./
COPY css ./css
COPY js ./js

ENV NODE_ENV=production
EXPOSE 3000

# Railway provides $PORT — serve will use it
CMD ["sh", "-c", "npx serve -s . -l ${PORT:-3000}"]
