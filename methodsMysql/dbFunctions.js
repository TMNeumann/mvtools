async function dbFunctions(data, arg){
    // connect to db 
    const database = require('../modelsMysql/db');
    const User = require('../modelsMysql/user');
    await database.sync();

    // create users
    if(arg === 'new'){
        //console.log(data.username)
        const newUser = await User.create({
            name: data.username,
            email: data.email,
            password: data.password,
            sector: data.sector,
            type: data.type,
            active: true
        })
        return 'cadastrado com sucesso'  
    }
    // verify Type of user
    if(arg === 'verifyType'){
        const user = await User.findOne({
            where: {
                id: data
            }
        })
        return user.type
    }
    //search
    if(arg === 'search'){
        console.log(data)
        // const users = await User.findOne({
        //     where: {
        //         name : username
        //     }
        // })
        // console.log('=======retorno =====')
        // console.log(usuarios.dataValues)
        // console.log('=======retorno =====')
        //return users.dataValues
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
    // serach for recover id
    if(arg === 'searchResetId'){
        console.log(data)
        const user = await User.findOne({
            where: { 
                resetID: data
            }
        })
        if (user) return user
        else return false 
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
        console.log(data)
        const user = await User.update({
            password: data.hashedPassword   
            },{
                where: {
                id: data.user
            }
        })
       return true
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
    // deactivate user
    // if(arg === deactivate){
    //     const user = await User.update({
    //         active: false
    //         }, {
    //             where: {
    //             name: username
    //         }
    //     })
    //     return = 'usuario desativado'
    // }
}
module.exports = dbFunctions