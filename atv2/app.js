const express = require('express');
const app = express(); //criar instância do express
const PORT = 8081;

app.use(express.json()); //aceitar como json


app.post('/soma', (req, res) => {
    try {

        const { soma: {num1, num2, num3} } = req.body; //criar as constantes


        if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
            res.status(400).json({ message: `Error: Número inválido!` })
        } else {
            console.log(`O valor da soma é: ${num1 + num2 + num3}`); //para soma dos números
            res.status(201).json({ message: `O valor da soma é: ${num1 + num2 + num3}` })
        }
    
    } catch (error) {
    console.error(`Erro: `, error);
    res.status(500).json({ errorMessage: error });
    }
})

//ultima parte do codigo
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})