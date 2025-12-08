const db = require('../config/db');

class Note {
    static async getAll () {
        try{
            const sql = `SELECT etudiant.id_etudiant, CONCAT('[', 
            GROUP_CONCAT(
                CONCAT(
                    '{',
                        '"note":', note.note, ',',
                        '"coef":', matiere.coefficient,
                                '}'
                            )
                        ),
                    ']'
                ) AS notes
            FROM etudiant
            LEFT JOIN note 
                ON note.id_etudiant = etudiant.id_etudiant
            LEFT JOIN matiere 
                ON matiere.id_matiere = note.id_matiere
            GROUP BY 
                etudiant.id_etudiant,
                etudiant.nom
            LIMIT 0, 25; `

            const [rows] = await db.query(sql)
            if(!rows){
                return null
            }

            return rows

        }catch(err){
            console.log(err)
            return err
        }

    }
    static async getNoteById (id){
        try{
            const sql = "SELECT matiere.nom_matiere, note.note,  matiere.coefficient FROM note LEFT JOIN matiere ON matiere.id_matiere = note.id_matiere WHERE id_etudiant = ?";
            const [rows] = await db.query(sql,[id]);
            return rows;
        }catch(err){
            console.log(err);
        }
    }
    static async noteExited(id_etudiant,id_matiere) {
        try{
            const sql = "SELECT note.note FROM note WHERE id_etudiant = ? AND id_matiere = ?"
            const result =  await db.query(sql,[id_etudiant,id_matiere])
            return result
        }catch(err){
            console.log(err);
            return err 
        }
    }
    static async Create(id,{note,id_matiere}){
        try{
            const sql = "INSERT INTO note (note,id_etudiant, id_matiere) VALUES (?, ?, ?)";
            const result = db.query(sql,[note,id, id_matiere]);
            return result;
        }catch(err){
            console.log(err);
        }
    }
    static async Delete(id){
        try{
            const sql = "DELETE FROM note where id = ?";
            await db.query(sql,[id]);
        }catch(err){
            console.log(err);
        }
    }
    static async Edit(id,{note,id_etudiant,id_matiere}){
        try{
            const sql = "UPDATE note set note = ?, id_etudiant = ?, id_matiere = ?";
            const [result] = await db.query(sql,[id, note, id_etudiant, id_matiere]);
            return result;
        }catch(err){
            console.log(err);
        }
    }

    
}
module.exports = Note;