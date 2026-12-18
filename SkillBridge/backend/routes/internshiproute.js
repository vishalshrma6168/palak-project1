const express =require('express');
const router=express.Router();

const authMiddleware = require('../middleware/authmiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const {
    createInternship,getAllInternships,getSingleInternship,
    updateInternship,deleteInternship
} = require('../controllers/internshipcontroller');

router.post('/create', authMiddleware, createInternship);

router.get('/all', getAllInternships);
router.get('/:id', getSingleInternship);
router.put('/:id', authMiddleware, updateInternship);
router.delete('/:id', authMiddleware, deleteInternship);

module.exports = router;