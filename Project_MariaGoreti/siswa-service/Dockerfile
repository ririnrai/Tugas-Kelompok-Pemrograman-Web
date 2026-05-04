FROM node:18-alpine

WORKDIR /app

# Salin package.json dan install dependency
COPY package*.json ./
RUN npm install

# Salin semua file ke dalam container
COPY . .

# Build aplikasi Next.js
RUN npm run build

# Ekspose port 3000 (port internal container)
EXPOSE 3000

# Jalankan aplikasi
CMD ["npm", "run", "start"]
