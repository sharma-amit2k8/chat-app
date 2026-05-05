const socket = io()

//Element
const msgDiv = document.getElementById('messages')
const locationDiv = document.getElementById('location')
const sidebarDiv = document.getElementById('sidebar')

//templates
const msgTemplate = document.getElementById('msg-template').innerHTML
const locationTemplate = document.getElementById('location-template').innerHTML
const sidebarTemplate = document.getElementById('sidebar-template').innerHTML

//properties
const { name, room } = Qs.parse(location.search, { ignoreQueryPrefix: true })

// const autoScroll = () => {
//     const messages = document.getElementById('messages')

//     const newMsg = messages.lastElementChild
//     const newMsgStyles = getComputedStyle(newMsg)
//     const marginBottom = parseInt(newMsgStyles.marginBottom)
//     const newMsgHeight = newMsg.offsetHeight + marginBottom

//     const visibleHeight = messages.offsetHeight

//     const containerHeight = messages.scrollHeight

//     const scrollOffset = messages.scrollTop + visibleHeight

//     if(containerHeight - newMsgHeight <= scrollOffset){
//         messages.scrollTop = messages.scrollHeight
//     }

// }

const autoScroll = () => {
  const el = document.getElementById('messages')
  const nearBottom =
    el.scrollTop + el.clientHeight >= el.scrollHeight - 100

  if (nearBottom) {
    el.scrollTop = el.scrollHeight
  }
}

socket.emit('join', {name, room}, (error) => {
    if(error){
        alert(error);
        location.href = '/'
    }
})

socket.on('msg', (message) =>{
    const html = Mustache.render(msgTemplate, {
        name: message.name,
        message : message.text,
        createdAt: moment(message.createdAt).format('h:mm a')
    })

    msgDiv.insertAdjacentHTML('beforeend', html)
    autoScroll()
})

socket.on('location', (message) => {
    const html  = Mustache.render(locationTemplate, {
        name: message.name,
        url : message.text,
        target : '_blank',
        content : 'My current location',
        createdAt: moment(message.createdAt).format('h:mm a')
    })
    locationDiv.insertAdjacentHTML('beforeend', html)
    // autoScroll()
    // const link = document.createElement('a')
    // link.href = url
    // link.textContent = 'My current location'
    // link.target = '_blank'
    // document.body.appendChild(link)
    
})

const SendButton = document.getElementById('submit-btn')
document.getElementById('message-form').addEventListener('submit', (e) => {
    e.preventDefault() 
    let msg = document.getElementById('message').value
    SendButton.setAttribute('disabled', 'disabled')
    console.log(msg)

    socket.emit('sendMessage',msg, (error) => {
        if(error){
            console.log(error)
            return}

        console.log('!!!delivered!!!')
        SendButton.removeAttribute('disabled')
        // msg = ''
        document.getElementById('message').value = ''
        document.getElementById('message').focus()
    })
    // document.getElementById('message').value = ''
})



const locationButton = document.getElementById('send-location')
locationButton.addEventListener('click', () => {
    if (!navigator.geolocation) {
        alert('Geolocation not supported by your browser')
        return
    }
    locationButton.setAttribute('disabled', 'disabled')

    navigator.geolocation.getCurrentPosition(
        (position) => {
            socket.emit('sendLocation', {
            latitude : position.coords.latitude,
            longitude: position.coords.longitude
        }, () => {
            console.log('Location shared!')
            locationButton.removeAttribute('disabled')
        })
        },
        (error) => {
            console.log('Error:', error)
            alert('Unable to fetch location')
            locationButton.removeAttribute('disabled')
        }
    )
})

socket.on('welcome', (msg) => {
    msgDiv.insertAdjacentHTML('beforeend', `<p>${msg.text}</p>`)
})

socket.on('roomData', ({room, users})=> {
    const html = Mustache.render(sidebarTemplate, {
        room,
        users
    })
    sidebarDiv.innerHTML = html
})

// socket.on('countUpdated', (count) => {
//     countEl.textContent = count
// })

// document.getElementById('increment').addEventListener('click', () => {
//     socket.emit('increment')
// })
