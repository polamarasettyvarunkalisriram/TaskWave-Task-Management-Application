const authcontroller = require('../model/auth');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const register = async (req, res) => {
  try {
    const salt = 10;
    const { name, email, password, roles } = req.body;
    if (!name || !email || !password || !roles) {
      return res.status(400).json({ message: 'fill all fiedls', status: 0 });
    }
    const result1 = await authcontroller.checkuser(email);
    if (result1.length > 0) {
      return res.status(404).json({ message: "User already exists" });
    }
    const hashedpassword = await bcrypt.hash(password, salt);
    const result = await authcontroller.newregister(name, email, hashedpassword, roles);

    return res.status(201).json({
      message: 'register successfully', status: 1, data: {
        user_id: result.insertId,
        name,
        email,
        roles,
      },
    });
  }
  catch (err) {
    return res.status(400).json({
      message: err.message, status: 0
    });
  }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'fill all fiedls', status: 0 });
    }
    const getuser = await authcontroller.checkuser(email);
    if (getuser.length === 0) {
      return res.status(404).json({ message: "User is not found ", status: 0 });
    }

    const result = getuser[0];
    const ismatch = await bcrypt.compare(password, result.password)
    if (!ismatch) {
      return res.status(500).json({ message: 'invalid details' });
    }
    const token = jwt.sign({ user_id: result.user_id, name: result.name, email: result.email, roles: result.roles }, process.env.SECRET_KEY, { expiresIn: '1hr' })
    console.log(result)
    return res.status(200).json({
      message: "Login successful", status: 1, token, data: {
        user_is: result.insertId,
        name: result.name,
        email: result.email,
        roles: result.roles,
      }
    })

  }
  catch (err) {
    return res.status(500).json({ message: 'error', err, status: 0 });
  }
}

const getlogindetails = async (req, res) => {
  try {
    return res.status(200).json({
      message: "Login details",
      status: 1,
      data: {
        user_id: req.user.user_id,
        email: req.user.email,
        name: req.user.name,
        roles: req.user.roles,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "error",
      err,
      status: 0,
    });
  }
};

const logout = (req, res) => {
  try {
    return res.status(200).json({ message: 'Logout successful', status: 1 })
  }
  catch (err) {
    return res.status(400).json({ message: 'error', status: 0 });
  }
}
const dashbaorddata = async (req, res) => {
  try {
    const result = await authcontroller.totalcount();
    return res.status(200).json({ status: 1, data: { Employeecount: result[0].Employeecount } })
  }
  catch (err) {
    return res.status(400).json({ message: 'error', status: 0 });
  }
}

const usereditdata = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, roles } = req.body;
    const result = await authcontroller.edituser(id, name, email, password, roles);
    return res.status(200).json({ status: 1, data: result })
  }
  catch (err) {
    return res.status(400).json({ message: 'error', status: 0 });
  }
}
const getsingleuser = async (req, res) => {

  try {

    const { id } = req.params;

    const result = await authcontroller.getsingleuser(id);

    return res.status(200).json({
      status: 1,
      data: result[0]
    });

  } catch (err) {

    return res.status(400).json({
      status: 0,
      message: 'Error'
    });

  }
}

const deleteuser = async (req, res) => {

  try {

    const { id } = req.params;
    const result = await authcontroller.getdeletes(id);
    return res.status(200).json({
      status: 1,
      message: 'delete successfully',
      data: result
    });

  }
  catch (err) {

    return res.status(400).json({
      status: 0,
      message: 'Error'
    });

  }
}
module.exports = { login, register, getlogindetails, logout, dashbaorddata, usereditdata, getsingleuser,deleteuser };