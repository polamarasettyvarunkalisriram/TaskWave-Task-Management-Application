const express = require('express');
const router = express.Router();

const usercontroller = require('../controller/usercontroller');

router.get('/userslist', usercontroller.getuserdata);

module.exports = router;