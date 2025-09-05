const express =require("express")

const app = express()
const PORT = 3001

app.get('/',(req, res)=>{
    res.send("HELLLO WORD")
})

const users=[{
    name:"Juan",
    age:20
}]

app.get('/users',(req, res)=>{
    res.json({code:'ok', message: 'Users are available', data:{users}})
})

app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en puerto ${PORT}`)
})