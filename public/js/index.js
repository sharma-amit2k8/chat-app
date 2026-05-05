const socket = io()

const joinForm = document.getElementById('join-form')
joinForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = document.getElementById('name').value
    const room = document.getElementById('room').value

    // socket.emit('join', { name, room }, (error) => {
    //     if(error) {
    //         alert(error)
    //         location.href = '/'
    //     }
    // })
    location.href = `/chat.html?name=${name}&room=${room}`
})