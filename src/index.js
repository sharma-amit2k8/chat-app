import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import http from  'http'
import { Server } from 'socket.io'
import { Filter } from 'bad-words'
import { genrateMessage } from './utils/messages.js'
import { addUsers, removeUser, getUser, getUserInRoom } from './utils/users.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const publicPath = path.join(__dirname, '../public')

const app =  express()
const server = http.createServer(app)
const io = new Server(server)

let filter = new Filter()

io.on('connection', (socket) => {

    socket.on('join', (joinedUser, callback) => {
        const {error, user} = addUsers({id : socket.id, name : joinedUser.name , room : joinedUser.room})

        if(error){
            return callback(error)
        }

        socket.join(joinedUser.room)
        socket.emit('welcome', genrateMessage('Admin',`Welcome ${joinedUser.name} to the chat`))
        io.to(joinedUser.room).emit('roomData', {
            room : joinedUser.room,
            users : getUserInRoom(joinedUser.room)
        })

        socket.broadcast.to(joinedUser.room).emit('msg', genrateMessage('Admin',`${joinedUser.name} has joined the chat`))
        callback()
    })

    socket.on('sendMessage', (msg, callback) => {
        const user = getUser(socket.id)

        if(filter.isProfane(msg)) {
            return callback('Profanity is not allowed!')
        }
        io.to(user.room).emit('msg', genrateMessage(user.name, msg))
        callback()
    })

    socket.on('sendLocation',(coords, callback) => {
        const user = getUser(socket.id)
        const url = `https://google.com/maps?q=${coords.latitude},${coords.longitude}`

        io.to(user.room).emit('location', genrateMessage(user.name, url))
        callback()
    })

    socket.on('disconnect', () => {
        const user = removeUser(socket.id)
        
        if(user) {
        io.to(user.room).emit('msg', genrateMessage('Admin',`${user.name} has left`))
        io.to(user.room).emit('roomData', {
            room : user.room,
            users : getUserInRoom(user.room)
        })
        }
    })

    socket.broadcast.emit('joined', genrateMessage('Admin', 'a new user has joined the chat'))

})

app.use(express.static(publicPath))

const port = process.env.PORT || 3000
server.listen(port, ()=> {
    console.log(`app started on server ${port}`)
})