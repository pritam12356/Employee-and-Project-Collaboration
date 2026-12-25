require("dotenv").config();

const app = require("./app");
const connectDatabase = require("./database/db");
const createDefaultAdmin = require("./database/createDefaultAdmin");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // Database Connection
        await connectDatabase();
        // Create Default Admin should run only 1 time
        await createDefaultAdmin();
        app.listen(PORT, () => {
            console.log(`Server is listening on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server");
        console.error(error.message);

        process.exit(1);
    }
};
startServer();