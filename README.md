This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

The app is a support-system that handles

## Getting Started

### 1. Clone the repository

either git clone (repository) or just download the zip file and unzip it.

##

### 2. Navigate into the project

cd support-system

##

### 3. Install dependencies

npm install

##

### 4. Create a postgreSQL database

Install [docker](https://www.docker.com/products/docker-desktop/) and then open the terminal and run:
- **docker --version**
- **docker compose version**

If both show versioninformation you've installed it correctly.

The compose.yaml should already exist in the projects root directory, it's where the **postgreSQL** image and info is. You can change the username, password and database name to whatever you want.

In the root directory, open the terminal and run:
- **docker compose up -d**

This starts **postgreSQL** and it runs in docker. To make sure it has been started, you can run the command:
- **docker compose ps**

This will show the **postgreSQL container**.

to stop the container, run:
- **docker compose down**

##