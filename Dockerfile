FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Install production dependencies
COPY package.json package-lock.json ./
RUN npm ci --only=production

# Copy app source
COPY . .

# If you want to build with a default env you can set ARG/ENV, but secrets should be passed at runtime.
ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "index.js"]
