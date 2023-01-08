FROM node:16-alpine as builder

# Install dependencies
RUN apk add --no-cache git
RUN npm install -g @angular/cli firebase-tools

# COPY package.json package-lock.json ./
# RUN npm install 

# CMD ng serve