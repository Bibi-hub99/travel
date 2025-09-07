const express = require("express")
const {createUserAccount,userLogin,forgotPassword} = require("../crud/users")
const UserRouter = express.Router()

UserRouter.post('/account/register',createUserAccount)
UserRouter.post('/account/login',userLogin)
UserRouter.post('/account/forgot-password',forgotPassword)

module.exports = UserRouter