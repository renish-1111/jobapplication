const basicdetailRepo = require('../repositories/basicdetails.repository');
const addressRepo = require('../repositories/address.repository');
const db = require("../db/db.config");

class FormService {

    async insertForm(basic_detail, address, educations, expirience, language, technology, referance, Preferances) {
        let connection;
        try {
            connection = await db.getConnection();
            await connection.beginTransaction();
            const basicDetailId = await basicdetailRepo.create(basic_detail, connection);
            const addressId = await addressRepo.create(basicDetailId, address, connection);
            await connection.commit();
            return { basicDetailId, addressId };
        } catch (error) {
            console.log(error);
            if (connection) await connection.rollback();
            throw error;
        } finally {
            if (connection) connection.release();
        }
    } 
}

module.exports = new FormService();