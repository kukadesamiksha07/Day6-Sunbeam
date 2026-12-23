
const mysql2 = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config({ path: './ass7.env' });

let db;

async function connectDb() {
    db = await mysql2.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 3306,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_APPDB
    });

    console.log("Database Connected Successfully!");
}

async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM user");
        return rows;
    }
    catch (error) {
        console.log("Error:", error);
    }
}

async function getUserById(id) {
    try {
        const sql = "SELECT * FROM user WHERE id = ?";
        const [rows] = await db.execute(sql, [id]);
        return rows[0] || null;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM user WHERE email = ?";
        const [rows] = await db.execute(sql, [email]);
        return rows[0] || null;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "INSERT INTO user(name, email, password, phone, designation, role) VALUES(?,?,?,?,?,?)";
        const [rows] = await db.execute(sql, [
            name, email, password, phone, designation, role
        ]);
        return rows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function updateUser(id, name, designation, role) {
    try {
        const sql = "UPDATE user SET name = ?, designation = ?, role = ? WHERE id = ?";
        const [rows] = await db.execute(sql, [
            name, designation, role, id
        ]);
        return rows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function updateStatus(id, status) {
    try {
        const sql = "UPDATE user SET status = ? WHERE id = ?";
        const [rows] = await db.execute(sql, [status, id]);
        return rows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function deleteUser(id) {
    try {
        const sql = "DELETE FROM user WHERE id = ?";
        const [rows] = await db.execute(sql, [id]);
        return rows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function main() {
    try {
        // Connect Database
        await connectDb();

        // 1. Get all users
        const users = await getAllUsers();
        console.log("All Users:", users);

        // 2. Get user by ID
        const userById = await getUserById(1);
        console.log("User By ID:", userById);

        // 3. Get user by email
        const userByEmail = await getUserByEmail('nilesh@gmail.com');
        console.log("User By Email:", userByEmail);

        // 4. Create user
        const created = await createUser(
            'John',
            'john@gmail.com',
            'john123',
            '9876543210',
            'Developer',
            'USER'
        );
        console.log("Created User:", created);

        // 5. Update user
        const updated = await updateUser(
            1, 'John Doe', 'Senior Dev', 'ADMIN'
        );
        console.log("Updated User:", updated);

        // 6. Update status
        const statusUpdated = await updateStatus(1, 'ACTIVE');
        console.log("Status Updated:", statusUpdated);

        // 7. Delete user
        const deleted = await deleteUser(1);
        console.log("Deleted User:", deleted);

    }
    catch (err) {
        console.log("Error:", err);
    }
    finally {
        if (db) {
            await db.end();
        }
    }
}

main();
