# QuickPass - Backend

## Table of contents

1. [Introduction](#introduction)
2. [Installation](#installation)
3. [Deployment](#deployment)

### Introduction:

This is the backend portion for the web application portion of the 'QuickPass' project our group is designing and implementing for our capstone project. The backend is running through Node.js which allows javascript to be used outside of the browser. Node.js also has a built in webserver which can be started with `node run index.js`. To make development easier and faster the Express.js framework is used to developed the backend for the web application. The database that is used for this project is mongodb hosted in mongo's cloud service Mongo Atlas. The packages used in this project can be found in the [package.json](/web-app/backend/package.json) file.
The important packages are the following: express (framework), jsonwebtoken, crypto-js(authentication), mongodb, mongoose(database), dotenv(secrets).

### Installation:

To run this project locally the following is required to be installed.
An installation of [Node.js](https://nodejs.org/en/).
After Node.js is installed all dependencies for the backend can be installed by using [npm](https://www.npmjs.com/). To install these dependences use the terminal to go to the backend directory where this README is located. Then simply use the command `npm install`.

This project is set up to use [Mongo Atlas](https://account.mongodb.com/account/register) and as such an account is also required to use their service. Once and account is created you can log into the service. First a cluster has to be created in order to store data, for our project we will be using the free cluster as we do not have strict preformance requirements for the data (the free cluster is very fast regardless) and the data we are collecting is very small (less than 500 mB).

Once the cluster is finished initilzating the uri to the database and the namespace have to be provided under RESTWEBSITE_DB_URI and RESTWEBSITE_NS in a .env file. Once these are provided connectiveity to the database should be working. This .env file also requires a secret to be used with the jwt tokens for authentication and should be provided at this time as well. The desired port number should also be added.

Once this is finished installation of the project is complete and deployment or development can be done depending on the use case.

### Deployment:

Deployment can be done through a service such as [AWS](https://aws.amazon.com/), however as this application is to be only used on a local network it is slightly out of scope of this project. To deploy the project locally simpily use `npm run` and the script should run the Node.js server.
