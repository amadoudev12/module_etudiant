const exprss = require('express');
const { getNotes, createNote, deleteNote, editNote, getNoteById, genererPdf, setMoyenne } = require('../controllers/controller.note');
const router = exprss.Router();

router.get('/',getNotes);
router.get('/makeMoyenne',setMoyenne);
router.get('/:id',getNoteById);
router.get('/collante/:id',genererPdf);
router.post('/:id',createNote);
router.delete('/:id',deleteNote);
router.patch('/',editNote);

module.exports = router;