
const express = require('express');
const router = express.Router();

const taskcontroller = require('../controller/taskcontroller');
const authmiddleware = require('../middleware/loginverify');

router.post('/createtask',authmiddleware,taskcontroller.createtask)
router.get('/tasklist/:user_id',taskcontroller.gettaskid)
router.get('/taskdata',authmiddleware,taskcontroller.gettaskdata)
router.get('/alltask',taskcontroller.getalltasks);
module.exports = router;