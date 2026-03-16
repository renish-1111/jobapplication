const db = require("../db/db.config")

class BasicDetailRepository {

    async create(basicDetail, connection) {
        const conn = connection || db;
        const sql = "INSERT INTO basic_details (fname,lname,designation,email,phone,gender,bod,relationship_status_id) VALUES (?,?,?,?,?,?,?,?)"
        const values = [basicDetail.fname, basicDetail.lname, basicDetail.designation, basicDetail.email, basicDetail.phone, basicDetail.gender, new Date(basicDetail.bod), basicDetail.relationshipstatus];
        console.log({ sql, values });
        
        const [result] = await conn.execute(sql, values);
        return result.insertId;
    }

    async findAll() {
        const sql = "SELECT (id,fname,lname,designation,email,phone,gender,bod,relationship_status_id) FROM basic_details";
        const results = await db.execute(sql);
        return results;
    }

    async findById(id) {
        const sql = "SELECT (id,fname,lname,designation,email,phone,gender,bod,relationship_status_id,state,city,zipcode) FROM basic_details WHERE id = ?"
        const [results] = await db.execute(sql, [id]);
        return results[0];
    }

    async update(id, basicDetail) {
        const sql = "UPDATE basic_details SET fname = ?, lname = ?, designation = ?, email = ?, phone = ?, gender = ?, bod = ?, relationship_status_id = ?, state = ?, city = ?, zipcode = ? WHERE id = ?";
        const values = [basicDetail.fname, basicDetail.lname, basicDetail.designation, basicDetail.email, basicDetail.phone, basicDetail.gender, basicDetail.bod, basicDetail.relationshipstatus, basicDetail.state, basicDetail.city, basicDetail.zipcode, id];
        const [result] = await db.execute(sql, values);
        return result.affectedRows;
    }

    async delete(id) {
        const sql = "DELETE FROM basic_details WHERE id = ?";
        const [result] = await db.execute(sql, [id]);
        return result.affectedRows;
    }

}

module.exports = new BasicDetailRepository();
