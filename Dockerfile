# Use uma imagem Node como base para a construção
FROM node:16-alpine AS build

# Defina o diretório de trabalho
WORKDIR /usr/src/app

# Copie os arquivos de dependências
COPY package*.json ./

# Instale as dependências
RUN npm install

# Copie o restante do código da aplicação
COPY . .

# Construir a aplicação React
# remover para modo desenvolvimento e colocar 'npm start'
RUN npm run build

# Use uma imagem Nginx para servir os arquivos estáticos
FROM nginx:alpine
COPY --from=build /usr/src/app/build /usr/share/nginx/html

# Exponha a porta para servir a aplicação
# para modo desenvolvimento, colocar 'EXPOSE 3000'
EXPOSE 80

# Comando para iniciar o Nginx
# para modo desenvolvimento, colocar 'CMD ["npm", "start"]'
CMD ["nginx", "-g", "daemon off;"]
