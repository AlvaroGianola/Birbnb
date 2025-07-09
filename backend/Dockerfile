FROM node:22-alpine

WORKDIR /backend

COPY . ./

RUN npm install

EXPOSE 5050

ENTRYPOINT ["npm", "run"]

CMD ["dev"]