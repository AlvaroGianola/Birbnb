FROM node:22-alpine

WORKDIR /frontend

COPY . ./

RUN npm install

EXPOSE 3000

ENTRYPOINT ["npm", "run"]

CMD ["start"]