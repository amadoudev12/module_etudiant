const Note = require('../models/model.note')
const Etudiant = require('../models/model.etudiant');
const Matiere = require('../models/model.matiere');
//lorquon recuperer toute les moyenne et on claculais la moyenne
// const moyenneStudentTab = (tab) => {
//     console.log(tab);
//     const notes = tab.map(n => ({
//         note: Number(n.note),
//         coefficient: Number(n.coef)
//     }));
//     console.log(notes);
    
//     const coeficient = notes.reduce((acc,n)=> acc+n.coefficient,0);
//     const sum = notes.reduce((acc,n)=> acc + (n.note * n.coefficient),0);
//     const moyenne = sum / coeficient;
//     console.log('la sum est',sum);
//     console.log('la moyenne est',moyenne);
//     console.log('le coeficient est',coeficient);
//     const moyenneArrondi = Math.round(moyenne)
//     return moyenneArrondi
// };
// exports.makeStudentMoy = async()=>{
//     try{
//         const tabStudent = []
//         const getStudent = await Note.getAll()
//         if(!getStudent){
//             return null
//         }
//         getStudent.forEach((student)=>{
//             const notes = JSON.parse(student.notes )
//             const moyStudent = moyenneStudentTab(notes)
//             const des = admisibility(moyStudent)
//             const studentWithMoyenne = {
//                 id:student.id_etudiant,
//                 moy:moyStudent,
//                 des:des
//             }
//             tabStudent.push(studentWithMoyenne)
//         })
//         return tabStudent
//     }catch(err){
//         console.log(err);
//         return err
//     }
// }
//accumeler la moyenne
const moyenneCalcule = (note,coef, moy, coefT)=>{
    const ancienTotal = (moy*coefT)
    const nouveauTotal  = ancienTotal + (note*coef)
    //console.log('moyennei: ', moy)
    console.log(moy);
    return nouveauTotal/coefT
}
const admisibility = (moyenne) => {
    return moyenne >= 10 ? 'admisible' : 'non admis';
};
exports.coefficientTotal = async (id_filiere)=>{
    try{
        const coefT = await Matiere.getCoefficientTotal(id_filiere)
        console.log(coefT);
        
        return coefT.coefT
    }catch(err){
        console.log(err);
        return err
    }
}
exports.coefficientMatiere = async (id_matiere)=>{
    try{
        const coefM = await Matiere.getByIdMat(id_matiere)
        const coefficientObjet = coefM.coefficient
        console.log(coefficientObjet.coefficient);
        
        return coefficientObjet.coefficient
    }catch(err){
        console.log(err);
        return err
    }
}
exports.moyenneUpdate = async({id,note,id_matiere}) => {
    try {
        //id: est celui de l'etudiant
        const coefficientMat = await exports.coefficientMatiere(id_matiere)
        const student = await Etudiant.getStudent(id)
        const moyenne = student.student.moyenne
        console.log('moyenne recuperer: ',moyenne);
        
        const idFiliere = student.student.id_filiere
        const coefficients = await exports.coefficientTotal(idFiliere)
        const newMoyenne = moyenneCalcule(note,coefficientMat,moyenne,coefficients)
        console.log('moy:'+newMoyenne+'coefficientMat:'+coefficientMat+'coefficients:'+coefficients);
        const des = admisibility(newMoyenne)
        return {
            moyenne:newMoyenne,
            des:des
        }
    }catch(err){
        return err
    }
}

exports.postMoyStudent = async({id,note,id_matiere})=>{
    //const tabStudent = await exports.makeStudentMoy()
    const {moyenne,des} = await exports.moyenneUpdate({id,note,id_matiere})
    
    try{
        // for(const tab of tabStudent){
        //     await Etudiant.AddMoyAndDecision(tab.id, tab.moy, tab.des)
        // }
        await Etudiant.AddMoyAndDecision(id,moyenne,des)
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
