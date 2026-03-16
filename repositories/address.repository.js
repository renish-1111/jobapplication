const db = require("../db/db.config")

class AddressRepository {

    async create(id, address, connection) {
        const conn = connection || db;
        const sql = "INSERT INTO addresses (candidate_id, address1, address2, state, city, zipcode) VALUES (?,?,?,?,?,?)"
        const values = [id, address.address1, address.address2, address.state, address.city, address.zipcode];
        const [result] = await conn.execute(sql, values);
        return result.insertId;
    }

    async findAll() {
        const sql = "SELECT (candidate_id, address1, address2, state, city, zipcode) FROM addresses";
        const results = await db.execute(sql);
        return results;
    }

    async findById(id) {
        const sql = "SELECT (candidate_id, address1, address2, state, city, zipcode) FROM addresses WHERE candidate_id = ?"
        const [results] = await db.execute(sql, [id]);
        return results[0];
    }

    async update(id, address) {
        const sql = "UPDATE addresses SET address1 = ?, address2 = ?, state = ?, city = ?, zipcode = ? WHERE candidate_id = ?";
        const values = [address.address1, address.address2, address.state, address.city, address.zipcode, id];
        const [result] = await db.execute(sql, values);
        return result.affectedRows;
    }

    async delete(id) {
        const sql = "DELETE FROM addresses WHERE candidate_id = ?";
        const [result] = await db.execute(sql, [id]);
        return result.affectedRows;
    }

}

module.exports = new AddressRepository();