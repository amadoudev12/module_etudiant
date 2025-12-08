const db = require('../config/db')

class Matiere {
    static async getById(id){
        try{
            const sql = "SELECT * FROM matiere WHERE id_filiere = ?"
            const [rows] = await  db.query(sql,[id])
            return {
                matieres:rows
            }
        }catch(err){
            console.log(err);
            throw err
        }
    }
    static async getByIdMat(id){
        try{
            const sql = "SELECT coefficient FROM matiere WHERE id_matiere = ?"
            const [rows] = await  db.query(sql,[id])
            return {
                coefficient:rows[0]
            }
        }catch(err){
            console.log(err);
            throw err
        }
    }
    static async getCount (){
        try{
            const sql = "SELECT COUNT(*) AS total_mat FROM matiere"
            const [rows] = await db.query(sql);
            console.log(rows);
            return rows[0];
        }catch(err){
            console.log(err)
        }
    }
    static async getCoefficientTotal(id) {
        try{
            const sql = "SELECT SUM(coefficient) AS coefT FROM matiere WHERE id_filiere = ?"
            const rows = await db.query(sql,[id])
            console.log(rows);
            
            return rows[0][0]
        }catch(err){
            console.log(err);
            return err
        }
    }
}
module.exports = Matiere