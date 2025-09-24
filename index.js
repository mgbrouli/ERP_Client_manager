const express = require("express")

const app = express()

const PORT = 3000


app.get("/", (req, res)=>{
    res.status(200).json({ mensagem: "Api funcionando perfeitamente"})

})




app.listen(PORT, ()=> {
    console.log("Servidor rodando na porta" + PORT)
})
