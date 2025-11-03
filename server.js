import express from "express";
const app = express();
app.use(express.json());

let alunos = [];
let novoid = 0;

app.post("/aluno", (req, res)=>{
    const {nome, turma} = req.body;
    if(!nome || !turma){//verificar se a variavelnome ou turmar está nula
        return res.status(400).json({erro: "O nome e a turma precisa ser enviado"});
    }
    novoid++;
    const novoAluno = {id: novoid , nome, turma};
    alunos.push(novoAluno);
    return res.status(201).json(novoAluno)
});

app.get('/aluno', (req, res)=>{
    res.json(alunos);
});

app.put('/aluno', (req, res)=>{
    const id = req.params.id;
    const {nome, turma} = req.body;
    let aluno = aluno.find(x => x.id == id);
    if(!aluno) {
        returnres.status(404).json({erro: 'O nome não foi encontrado'})
    }
    if(!nome || !turma){//verificar se a variavelnome ou turmar está nula
        return res.status(400).json({erro: "O nome e a turma precisa ser enviado"});
    }
    aluno.nome = nome;
    aluno.turma = turma;
    return res.status(200).json({update: "Aluno alterado com sucesso"});
});

app.delete('/aluno/:id', (req, res)=>{
    const id = req.params.id;
    let alunoIndex = alunos.findIndex(x => x.id == id);
    if(alunoIndex == -1){
        return res.status(404).json({erro: "aluno não foi encontrado"})
    }
    aluno.splice(alunoIndex, 1);
    return res.status(204).json({delete: "aluno excluido com sucesso"});
});


//Iniciar nosso servidor
app.listen(3000, ()=>{
    console.log("Servidor rodando em http://localhost:3000");
});