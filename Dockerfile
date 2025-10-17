# Use an official Node.js image as the base
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package.json and lock file
COPY package.json package-lock.json* yarn.lock* pnpm-lock.yaml* ./

# Install dependencies
RUN \
    if [ -f package-lock.json ]; then npm ci; \
    elif [ -f yarn.lock ]; then yarn install --frozen-lockfile; \
    elif [ -f pnpm-lock.yaml ]; then yarn global add pnpm && pnpm install; \
    else npm install; \
    fi

# Copy all source files
COPY . .

# Build the React app (assuming Vite or Create React App)
RUN npm run build

# Use a lightweight web server for production
# For Vite: serve the dist with 'serve'
# For CRA: serve the build with 'serve'
RUN npm install -g serve

EXPOSE 4173

# Start the app in production mode
CMD ["serve", "-s", "dist", "-l", "4173"]



