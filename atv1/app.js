const express = require('express');
const app = express(); //criar instância do express
const PORT = 8081;
//PASSO 1: CONST....
//PASSO 2:app.listen..
// PASSO 3: app.(get)...("/nomedonegocio", (req, res) =>


app.use(express.json()); //aceitar como json

//começar a postagem
app.post('/mensagens', (req, res) =>{
    
    try {
        const {mensagens} = req.body;
        console.log(mensagens.nome, mensagens.idade, mensagens.time);

        res.status(201).json({ message: `Olá ${mensagens.nome}, sua idade é ${mensagens.idade} e seu time favorito é ${mensagens.time}`})
        
    } catch (error) {
        console.error(`Erro: `, error);
        res.status(500).json({errorMessage: error });
        
    }
});

//ultima parte do codigo
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})