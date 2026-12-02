##

This app is a ticket support-system where a user can create a ticket to request help with hardware, software and network. It works great for those in IT that needs a simple support system to manage user tickets along with a simple comment section to comment on current issues and progress on the ticket.

### whats used

- Next.js with react and typescript
- Tailwind CSS with Shadcn/ui
- postgreSQL
- Drizzle-kit
- docker

##

### Functions

- You can create a ticket, give it a title, description, who reported it and then the category
- At / you can view the registered users, get to create a ticket or to view all tickets
- At /ticket you can look at all of the tickets created. You can click on a ticket to check its information, along with updating its status to Open, In progress or Resolved
- you can comment on a ticket, and it'll only show up for the ticket you commented on

##

## Before getting started

Before cloning, make sure your computer has a compatible node.js version and that you have a postgreSQL database. The instructions do go through the process of making one with docker if you don't have one. There is a compose.yaml file already in the root directory, so if you do already have a postgreSQL database ready, make sure everything matches up. Remember to also create a .env file and copy paste whats in the .env.example into there and change the USERNAME, PASSWORD and DATABASE_NAME accordingly.
Of course everything goes into detail the further you scroll down.

- **IMPORTANT!** Make sure to follow the drizzle-kit instructions thoroughly and follow them accordingly. otherwise the project will not work.

##

## Getting Started

### 1. Clone the repository

either git clone (repository) or just download the zip file and unzip it.

##

### 2. Navigate into the project

cd support-system

##

### 3. Install dependencies

npm install or npm ci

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

**IMPORTANT! ALWAYS MAKE SURE DOCKER IS RUNNING WHILE YOU'RE CONFIGURING EVERYTHING AND WHEN YOU RUN THE APP ITSELF**

##

### 5. configurating Drizzle

Add the line of code thats in your **.env.example** into your actual **.env** file, remember to change the USERNAME, PASSWORD and DATABASE_NAME to what it says in **compose.yaml**, otherwise it wont work at all. Everything else needed already exists within' the root directory.

In the project there should be a directory called **db** with the file **schema.ts**, this is where your database tables and columns are. to generate and migrate them into the database, run:
- **npx drizzle-kit generate**
- **npx drizzle-kit migrate**

This generates and migrates everything in the schema into the database itself.

Drizzle has a tool called **Drizzle studio**. This allows you to look at the contents of your database through a website. To enter it, open your terminal in your root directory and run:
- **npx drizzle-kit studio**

Open the address thats given in the terminal. On the website you can add your own data, change data etc.

##

### 6. running the app

To start the app, run:
- **npm run dev**

to build the app and then run it in production mode, run:

- **npm run build**
- **npm run start**

##

