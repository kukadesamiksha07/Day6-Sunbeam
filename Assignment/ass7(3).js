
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

    console.log("Database Connected!");
}

async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules");
        return rows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id = ?";
        const [rows] = await db.execute(sql, [moduleId]);
        return rows[0] || null;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id = ?";
        const [rows] = await db.execute(sql, [courseId]);
        return rows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`;

        const [result] = await db.execute(sql, [
            courseId, moduleName, description, plannedHours
        ]);

        return result.insertId;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = `UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?`;

        const [result] = await db.execute(sql, [
            moduleName, description, plannedHours, moduleId
        ]);

        return result.affectedRows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?";
        const [result] = await db.execute(sql, [status, moduleId]);
        return result.affectedRows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id = ?";
        const [result] = await db.execute(sql, [moduleId]);
        return result.affectedRows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function main() {
    try {
        await connectDb();

        const modules = await getAllModules();
        console.log("All Modules:", modules);

        const module = await getModuleById(1);
        console.log("Module By ID:", module);

        const courseModules = await getModulesByCourse(1);
        console.log("Modules By Course:", courseModules);

        const newModule = await createModule(
            1,
            'Introduction to Java',
            'Java programming fundamentals',
            20
        );
        console.log("New Module ID:", newModule);

        const updated = await updateModule(
            1,
            'Advanced Java',
            'Advanced Java concepts',
            30
        );
        console.log("Updated Rows:", updated);

        const status = await updateModuleStatus(1, 'Ongoing');
        console.log("Status Updated Rows:", status);

        const deleted = await deleteModule(1);
        console.log("Deleted Rows:", deleted);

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
