const Note = require('../models/model.note')
const Etudiant = require('../models/model.etudiant')
const moyenneStudent = (tab) => {
    console.log(tab);
    const notes = tab.map(n => ({
        note: Number(n.note),
        coefficient: Number(n.coef)
    }));
    console.log(notes);
    
    const coeficient = notes.reduce((acc,n)=> acc+n.coefficient,0);
    const sum = notes.reduce((acc,n)=> acc + (n.note * n.coefficient),0);
    const moyenne = sum / coeficient;
    console.log('la sum est',sum);
    console.log('la moyenne est',moyenne);
    console.log('le coeficient est',coeficient);
    const moyenneArrondi = Math.round(moyenne)
    return moyenneArrondi
};
const admisibility = (moyenne) => {
    return moyenne >= 10 ? 'admisible' : 'non admis';
};
exports.makeStudentMoy = async()=>{
    try{
        const tabStudent = []
        const getStudent = await Note.getAll()
        if(!getStudent){
            return null
        }
        getStudent.forEach((student)=>{
            const notes = JSON.parse(student.notes )
            const moyStudent = moyenneStudent(notes)
            const des = admisibility(moyStudent)
            const studentWithMoyenne = {
                id:student.id_etudiant,
                moy:moyStudent,
                des:des
            }
            tabStudent.push(studentWithMoyenne)
        })
        return tabStudent
    }catch(err){
        console.log(err);
        return err
    }
}
exports.postMoyStudent = async()=>{
    const tabStudent = await exports.makeStudentMoy()
    try{
        for(const tab of tabStudent){
            await Etudiant.AddMoyAndDecision(tab.id, tab.moy, tab.des)
        }
        return {message:"moyenne envoye avec succes"}
    }catch(err){
        return err
    }
}
// exports.calculateAndSaveAverage = async(id,notes)=>{
//     try{
//         const moyenne = moyenneStudent(notes)
//         const des = admisibility(moyenne)
//         const update = await Etudiant.AddMoyAndDecision(id,moyenne, des)
//         return moyenne
//     }catch(err){
//         console.log(err);
//     }
// } 
