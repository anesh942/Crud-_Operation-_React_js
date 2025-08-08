* Updating Node Modules in React

To update your project’s node modules to the latest versions allowed by your current package.json:

Run the following command in your visual studio code cmd:

npm update

* Running JSON Server

Before starting the application, you need to run the JSON Server. This simulates a backend API using the db.json file.

Run the following command in your visual studio code cmd:

npx json-server --watch db.json --port 5000

* Start the Application

Once the JSON Server is running, start the development server for the frontend application using:

Run the following command in your visual studio code cmd:

npm run dev
