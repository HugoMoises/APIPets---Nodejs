import express from 'express';
import * as dotenv from 'dotenv';
import { pets } from "./dados.js"
import { randomUUID } from "crypto"

dotenv.config();

const app = express();
app.use(express.json());

const porta = process.env.PORT;
app.listen(porta, () => {
    console.log(`O servidor está rodando na porta ${porta}`);
})

app.get("/pets", (req, res) => {

    try {
        res.status(200).send({
            ok: true,
            message: "Lista de pets",
            data: pets
        })
    } catch (error) {
        return res.status(400).send({
            ok: false,
            message: error.toString()
        })
    }

})

//Get By ID
app.get("/pets/:id", (req, res) =>{

    try {
        const { id } = req.params
    
        const pet = pets.find((item) => item.id === id)
        if(!pet){
            return res.status(400).send({
                ok: false,
                message: "Pet não encontrado"
            })
        }

        res.status(200).send({
            ok: true,
            message: "Pet encontrado",
            data: pet
        })

    } catch (error) {
        return res.status(400).send({
            ok: false,
            message: error.toString()
        })
    }
})

app.post("/pets", (req, res) => {

    try {
        const body = req.body

        const novoPet = {
            id: randomUUID(),
            nome: body.nome,
            raça: body.raça,
            idade: body.idade,
            tutor: body.tutor
        }

        pets.push(novoPet)

        res.status(201).send({
            ok: true, 
            message: "Pet criado com sucesso",
            novoPet: novoPet,
            data: pets
        })
    } catch (error) {
        return res.status(400).send({
            ok: false,
            message: error.toString()
        })
    }
})

app.put("/pets/:id", (req, res) => {

    try {
        const { id } = req.params
        const { nome, raça, idade, tutor } = req.body
        const pet = pets.find((item) => item.id === id)
        if(!pet){
            return res.status(400).send({
                ok: false,
                message: "Pet não encontrado"
            })
        }

        pet.nome = nome
        pet.raça = raça
        pet.idade = idade
        pet.tutor = tutor

        res.status(200).send({
            ok: true,
            message: "Pet atualizado com sucesso",
            petUpdate: pet,
            data: pets
        })
    } catch (error) {
        return res.status(400).send({
            ok: false,
            message: error.toString()
        })
    }
})

app.delete("/pets/:id", (req, res) => {
    try {
        const { id } = req.params

        const pet = pets.findIndex((item) => item.id === id)
        if(pet < 0){
            res.status(400).send({
                ok: false,
                message: "Pet não encontrado"
            })
        }

        pets.splice(pet, 1)

        res.status(200).send({
            ok: true,
            message: "Pet excluído com sucesso.",
            data: pets
        })
    } catch (error) {
        res.status(400).send({
            ok: false,
            message: error.toString()
        })
    }
})
