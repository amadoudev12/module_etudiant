const ejs = require('ejs')
const path = require('path')
const { monyenne } = require('../function/function');
const Note = require('../models/model.note');
const Etudiant = require('../models/model.etudiant');
const puppeteer = require('puppeteer')
const fs = require('fs')
const os = require('os')
const noteService =require('../services/noteService')

const getNotes = async (req,res) => {
    try{
        const notes = await noteService.makeStudentMoy();
        return res.status(200).json(notes);
    }catch(err){
        return res.status(500).json({err});
    }
}
const getNoteById = async (req,res) =>  {
    try{
        const id = req.params.id;
        const notes = await Note.getNoteById(id)
        return res.status(200).json(notes)
    }catch(err){
        console.log(err);
        return res.status(500).json({err});
    }
}
const createNote = async (req,res) => {
    try{
        const id = req.params.id
        const {note, id_matiere} = req.body;
        const noteExit = await Note.noteExited(id,id_matiere)
        if(noteExit){
            return res.json({message:'la note existe deja '})
        }
        const newNote = await Note.Create(id,{note,id_matiere});
        const updateMoyenne = await noteService.postMoyStudent({id,note,id_matiere})
        return res.status(201).json({message:"note crée avec success",newNote, updateMoyenne});
    }catch(err){
        console.log(err);
        return res.status(500).json({err});
    }
}
const deleteNote = async (req,res) => {
    try{
        const id = req.params.id;
        const result = await Note.Delete(id);
        if(!result){
            return res.status(404).json({message:"etudiant non trouve"})
        }
        return res.status(200).json({message:"note supprimée avec success"});
    }catch(err){
        return res.status(500).json({err});
    }
}
const editNote = async (req,res) => {
    try{
        const id = req.params.id
        const {note, id_etudiant, id_matiere} = req.body;
        const noteEdit = Note.Edit(id,{note, id_etudiant, id_matiere});
        if(!noteEdit){
             return res.status(404).json({message:"etudiant non trouve",noteEdit})
        }
        return res.status(200).json({message:"note modidié avec success"});
    }catch(err){
        return res.status(500).json({err});
    }
}
const setMoyenne = async (req,res)  => {
    try{
        const moynnesMake = await noteService.postMoyStudent()
        return res.status(200).json(moynnesMake.message);
    }catch(err){
        return res.status(500).json({err});
    }
}

const genererPdf = async (req,res) => {
        const tempDir = path.join(os.tmpdir(),'puppeteer-session'+Date.now())
        fs.mkdirSync(tempDir,{recursive:true})
        console.log(__dirname);
    try{
        const id = req.params.id;
        const etudiant = await Etudiant.getStudent(id);
        const notes = await Note.getNoteById(id);
        console.log(notes);
        const {moyenne, total} = monyenne(etudiant.noteStudent);
        const fichierEjs = path.join(__dirname,"../views/pdf.ejs");
        console.log(fichierEjs);
        const html = await ejs.renderFile(fichierEjs,{notes:notes, moyenne:moyenne, total:total, etudiant:etudiant.student});
        const browser = await puppeteer.launch({
            headless:true,
            userDataDir:tempDir
        });
        const page = await browser.newPage();
        await page.setContent(html,{ waitUntil: "networkidle0" });
        const pdf = await page.pdf({
            format:'A4',
            printBackground:true,
            margin:{top:'20mm', bottom:"20mm"}
        });
        await browser.close();
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=collante.pdf");
        res.end(pdf);
        setTimeout(()=>{
            try{
                fs.rmSync(tempDir,{recursive:true, force:true})
                console.log('temp supprimer avec succes');
                
            }catch(err){
                console.log('imposible de supprimer le temp');
            }
        },500)
    }catch(err){
        //fs.rmSync(tempDir,{recursive:true, force:true})
        console.log(err);
        res.status(500).send({err});
        setTimeout(()=>{
            try{
                fs.rmSync(tempDir,{recursive:true, force:true})  
            }catch(_){}
        },500)
    }
}
module.exports = {getNotes, getNoteById, createNote, deleteNote, editNote, genererPdf, setMoyenne};

