FROM node:22-alpine

WORKDIR /app

COPY . ./

RUN npm install

ENV NODE_ENV development

EXPOSE 5050

ENTRYPOINT ["npm", "run"]

CMD ["dev"]