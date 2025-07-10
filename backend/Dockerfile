FROM node:22-alpine

WORKDIR /backend

COPY . ./

RUN npm install

# RUN npm run seed  # populate the database with initial data

EXPOSE 5050

ENTRYPOINT ["npm", "run"]

CMD ["dev"]