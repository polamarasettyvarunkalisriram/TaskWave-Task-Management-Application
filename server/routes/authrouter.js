const authrouter=require('../controller/authcontroller');
const express=require('express');
const router=express.Router()
const verifytoken =require('../middleware/loginverify');
router.post('/register',authrouter.register);
router.post('/login',authrouter.login);
router.get('/logindetails',verifytoken,authrouter.getlogindetails)
router.get('/logout',authrouter.logout);
router.get('/getdetails',authrouter.dashbaorddata)
router.put('/edit/:id',authrouter.usereditdata)
router.get('/edit/:id', authrouter.getsingleuser)
router.delete('/delete/:id', authrouter.deleteuser)




module.exports=router;