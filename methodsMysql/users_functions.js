async function dbFunctions(data, arg){
    // connect to db 
    const database = require('../modelsMysql/db');
    const User = require('../modelsMysql/user');
    const { Op } = require('@sequelize/core');
    await database.sync({
        force: false
    })
    // searchAll
    if(arg === 'searchAll'){
        const users = await User.findAll()
        let group = []
        users.forEach(element => {
            group.push(element.dataValues)
        });
        if (users) { return group }
        else {return null}
    }
    // create users
    if(arg === 'new'){
        if (data.name 
            && data.username
            && data.password 
            && data.access ) {
            const newUser = await User.create({
                name: data.name,
                lastname: data.lastname,
                username: data.username,
                email: data.email,
                origin: data.origin,
                estacao: data.estacao,
                password: data.password,
                access: data.access,
                active: true,
                resetID: ''
            })
            if (newUser) {
                return 'cadastrado com sucesso' 
            } else {
                return 'erro ao cadastrar usuário'
            }
        }
        else {return null}
    }
    // update
    if(arg === 'update'){
        if (data.name) {
            const updateUser = await User.update({
                name: data.name,
                lastname: data.lastname,
                email: data.email,
                origin: data.origin,
                estacao: data.estacao,
                access: data.access,
                active: true,
                resetID: ''
            }, {
                where: { id: data.id }
            })
            return updateUser 
        }
    }
    // verify Type of user
    if(arg === 'verifyAccess'){
        const user = await User.findOne({
            where: {
                id: data
            }
        })
        return user.access
    }
    // verify status of user
    if(arg === 'verifyActive'){
        const user = await User.findOne({
            where: {
                id: data
            }
        })
        return user.active
    }
     //searchByEmail
     if(arg === 'searchByEmail'){
        const users = await User.findOne({
            where: {
                email : data
            }
        })
        if (users) { return users.dataValues }
        else {return null}
    }
     //searchByUsername
     if(arg === 'searchByUsername'){
        const users = await User.findOne({
            where: {
                username : data
            }
        })
        if (users) { return users.dataValues }
        else {return null}
    }
     //searchByName
     if(arg === 'searchByName'){
        const users = await User.findAll({
            where: {
                name : {
                    [Op.like]: '%' + data + '%'
                }
            }
        })
        let userList = []
        if (users) { 
            users.forEach(el => {
                userList.push(el.dataValues)
            })
            return userList }
        else {return null}
    }
    //searchById
    if(arg === 'searchById'){
        const users = await User.findOne({
            where: {
                id : data
            }
        })
        if (users) { return users.dataValues }
        else {return null}
    }
    // search for recover id
    if(arg === 'searchResetId'){
        const user = await User.findOne({
            where: { 
                resetID: data
            }
        })
        if (user) { return user }
        else { return false }
    }  
    // reset password
    if(arg === 'resetPassword'){
        const user = await User.update({
            password: data.password,
            resetID: ''
            }, {
                where: { 
                    id: data.id
                }
            })
        return true
    } 
    // // update temporary ID from email recover
    if(arg === 'updateResetId'){
        const user = await User.update({
            resetID: data.newID
        }, {
            where: {
                email : data.email
            }
        })
        return true
    }
    // change password
    if(arg === 'changePassword'){
        const user = await User.update({
            password: data.password   
            },{
                where: {
                id: data.id
            }
        })
       return user
    }
    // remove reset ID
    if(arg === 'removeResetId'){
        const user = await User.update({
            resetID: ''
        }, {
            where: {
                id: data
            }
        })
        return true
    }
    // activate User
    if(arg === 'activateUser'){
        try {
            const activate = await User.update({
                active: true
                }, {
                    where: {
                    id: data
                }
            })
            return true
        } catch (error) {
            return error
        }
    }
    // deactivate User
    if(arg === 'deactivateUser') {
        try {
            const activate = await User.update({
                active: false
                }, {
                    where: {
                    id: data
                }
            })
            return true
        } catch (error) {
            return error
        }
    }
    // delete
    // if (arg === 'delete') {
    //     try {
    //         const deleteuser = await User.destroy({
    //             where: { id: data }
    //         })
    //         if ( deleteuser ) {
    //             return deleteuser
    //         } else {
    //             return null
    //         }
    //     } catch (error) {
    //         return error
    //     }
    // }
}
module.exports = dbFunctions