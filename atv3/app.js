const express = require('express');
const app = express(); //criar instância do express
const PORT = 8081;

app.use(express.json()); //aceitar como json


app.post('/login', (req, res) => {
    try {

        const { login: {usuario, senha} } = req.body;
        
        //para validar o resultado já estabelecido no código
        if (usuario == "angela" && senha == 4321) {
            console.log(`Usuário e senha corretos!`)
            res.status(201).json({ message: `Usuário e senha corretos!` })
        } else {
            console.log(`Usuário e senha incorretos!`)
            res.status(403).json({ message: `Usuário e senha incorretos!` })
        }
    
    } catch (error) {
    console.error(`Erro: `, error);
    res.status(500).json({ errorMessage: error });
    }
})

//ultima parte do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})