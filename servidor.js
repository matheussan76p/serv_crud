import express from "express";

const app = express();
app.use(express.json());

let LISTARALUNOS = [
    { id: 1, nome: "Guga" },
    { id: 2, nome: "Luiz" }
];

// rota principal
app.get("/", (req, res) => {
    return res.status(200).json({
        msg: "Servidor funcionando corretamente"
    });
});

// listar todos os alunos
app.get("/alunos", (req, res) => {
    return res.status(200).json(LISTARALUNOS);
});

// listar aluno por id
app.get("/alunos/:id", (req, res) => {
    const idParametro = Number(req.params.id);
    const aluno = LISTARALUNOS.find(aluno => aluno.id === idParametro);

    if (!aluno) {
        return res.status(404).json({ msg: "Aluno não encontrado" });
    }

    return res.status(200).json(aluno);
});

// cadastrar aluno
app.post("/alunos", (req, res) => {
    const { nome } = req.body;

    if (!nome) {
        return res.status(400).json({ msg: "O nome é obrigatório" });
    }

    const novoAluno = {
        id: LISTARALUNOS.length + 1,
        nome
    };

    LISTARALUNOS.push(novoAluno);

    return res.status(201).json({
        msg: "Aluno cadastrado com sucesso",
        aluno: novoAluno
    });
});

// iniciar servidor
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000 🚀");
});
