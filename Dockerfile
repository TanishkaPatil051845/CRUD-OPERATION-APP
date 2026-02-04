FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy entire project
COPY . .

# Build the app
RUN npm run build

# Expose ports
EXPOSE 5173 5000

# Default to serving the API
CMD ["npm", "run", "serve:api"]
