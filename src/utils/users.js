const users = []

export const addUsers = ({id, name, room}) =>{
    // Clean
     name = name.trim().toLowerCase()
     room = room.trim().toLowerCase()

    //Validate
    if(!room || !name) {
        return {
            error : "name and room are required"
        }
    }

    //check for Unique name in chatroom
    const existingUser = users.find((user) => {
        return user.room === room && user.name === name
    })

    if(existingUser){
        return {
            error : "name exists"
        }
    }

    //store User
    users.push({ id, room , name})
    return { id, room , name}
}

export const removeUser = (id) => {
    const index = users.findIndex((user) => {
        return user.id === id
    })

    if(index !== -1) {
        return users.splice(index,1)[0]
    } else {
        return {error : "user not found"}
    }

}

export const getUser = (id) => {
    return users.find((user) =>{
        return user.id === id
    })

    // if(!user){
    //     return {error : "user not found"}
    // } 

    // return user
}

export const getUserInRoom = (room) => {
    // let usersInRoom = []
    // // const user = users.find((user) =>{
    // //     if(user.room === room) {
    // //         usersInRoom.push(user)
    // //     }
    // // })

    // if(usersInRoom.length === 0){
    //     return {error : "user not found"}
    // } 

    // return usersInRoom

    return users.filter((user) => user.room === room)

}

// addUsers({
//     id : 22,
//     name : 'Avni',
//     room : 'room12'
// })

// addUsers({
//     id : 29,
//     name : 'anku',
//     room : 'room12'
// })

// addUsers({
//     id : 12,
//     name : 'amit',
//     room : 'room123'
// })

// console.log(users)
// // const user = getUser(22)
// const user = getUserInRoom('room123')
// console.log(user)
// // const res = removeUser(1)
// // console.log(res)

