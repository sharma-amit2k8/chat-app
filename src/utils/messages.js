export const genrateMessage = (name, text) => {
    return {
        name,
        text : text,
        createdAt : new Date().getTime()
    }
}