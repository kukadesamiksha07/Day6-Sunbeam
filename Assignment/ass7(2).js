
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


async function getAllCourses() {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM courses"
        );
        return rows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}


async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id = ?";
        const [rows] = await db.execute(sql, [courseId]);

        return rows[0] || null;
    }
    catch (err) {
        console.log("Error:", err);
    }
}


async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`;

        const [result] = await db.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        ]);

        return result.insertId;
    }
    catch (err) {
        console.log("Error:", err);
    }
}


async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `UPDATE courses
        SET course_name = ?,
            description = ?,
            start_date = ?,
            end_date = ?,
            total_planned_hours = ?
        WHERE course_id = ?`;

        const [result] = await db.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours,
            courseId
        ]);

        return result.affectedRows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}


async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?";

        const [result] = await db.execute(sql, [
            status,
            courseId
        ]);

        return result.affectedRows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id = ?";
        const [result] = await db.execute(sql, [courseId]);

        return result.affectedRows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?";
        const [rows] = await db.execute(sql, [status]);

        return rows;
    }
    catch (err) {
        console.log("Error:", err);
    }
}

// Main Function
async function main() {
    try {
        await connectDb();

        // 1. Get All Courses
        const courses = await getAllCourses();
        console.log("All Courses:", courses);

        // 2. Get Course By ID
        const course = await getCourseById(1);
        console.log("Course By ID:", course);

        // 3. Create Course
        const newCourse = await createCourse(
            'Java Full Stack',
            'Complete Java Full Stack Development',
            '2026-12-25',
            '2027-03-25',
            120
        );
        console.log("New Course ID:", newCourse);

        // 4. Update Course
        const updated = await updateCourse(
            1,
            'Advanced Java',
            'Advanced Java Development',
            '2026-12-25',
            '2027-04-25',
            150
        );
        console.log("Updated Rows:", updated);

        // 5. Update Course Status
        const status = await updateCourseStatus(1, 'Ongoing');
        console.log("Status Updated Rows:", status);

        // 6. Delete Course
        const deleted = await deleteCourse(1);
        console.log("Deleted Rows:", deleted);

        // 7. Get Courses By Status
        const filteredCourses = await getCoursesByStatus('Ongoing');
        console.log("Courses By Status:", filteredCourses);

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
