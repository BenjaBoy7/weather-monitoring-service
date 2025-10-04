FROM node:20-alpine

WORKDIR /app

# Copy package.json and package-lock.json first (for caching)
COPY package*.json ./

# Install dependencies inside container
RUN npm install

# Copy the rest of the code
COPY . .

# Expose port
EXPOSE 4000

# Run dev server
CMD ["npm", "run", "dev"]
