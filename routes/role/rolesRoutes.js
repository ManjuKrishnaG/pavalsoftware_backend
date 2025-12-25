const express = require('express')
const router = express.Router();
const roleController = require('../../controllers/Master/roleController/rolesController');


router.post('/create', roleController.createRole);
router.get('/all-role', roleController.getRoles);
router.post('/edit', roleController.editRoleName);
router.post('/delete',  roleController.deleteRole);


module.exports = router;
