import express from "express";
import Disciplina from './models/Disciplina.js';
import Professor from './models/Professor.js';

const app = express();
const PORT = 3000;



// Configura o EJS como motor de views
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
// pasta onde ficam os arquivos .ejs
app.set("views", "./views"); 
//Liberar acesso a pasta public
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use(express.static(__dirname + '/public'))



app.get("/", (req, res) => {
  res.render("index");
});

//Rotas de disciplina
app.get("/disciplina/lst", async (req, res) => {
  const disciplinas = await Disciplina.find()
  res.render("disciplina/lst", {disciplinas});
});


app.get("/disciplina/add",  (req, res) => {

  res.render("disciplina/add");
});

app.post("/disciplina/add", async (req, res) => {
  const {nome, carga_horaria, semestre, professor_responsavel, sala} = req.body;
  //grava no banco de dados(Mongo)
  await Disciplina.create({nome, carga_horaria, semestre, professor_responsavel, sala});
  res.render("disciplina/addok");
});

//Excluir

app.get('/disciplina/del/:id', async (req, res) => {
   const disciplina = await Disciplina.findByIdAndDelete(req.params.id)
   res.redirect("/disciplina/lst")
})


//Edição

app.get('/disciplina/edt/:id', async (req, res) => {

const disciplina = await Disciplina.findById(req.params.id)

res.render("disciplina/edt", {disciplina})

})
app.post('/disciplina/edt/:id', async (req, res) => {

const disciplina = await Disciplina.findByIdAndUpdate(req.params.id, req.body)

res.render("disciplina/edtok")

})
// rota para pesquisar disciplina pela primeira letra
app.post('/disciplina/lst', async (req, res) => {
  const { pesquisar } = req.body;

  const disciplinas = await Disciplina.find({
    nome: new RegExp('^' + pesquisar, 'i') // <- começa com a letra
  });

  res.render("disciplina/lst", { disciplinas });
});

//Rotas de professor
app.get("/professor/lst", async (req, res) => {
  const professores = await Professor.find()
  res.render("professor/lst", {professores});
});

app.get("/professor/add",  (req, res) => {

  res.render("professor/add");
});

app.post("/professor/add", async (req, res) => {
  const {nome, formacao} = req.body;
  await Professor.create({nome, formacao});
  res.render("professor/addok");
});

//Excluir

app.get('/professor/del/:id', async (req, res) => {
   const professores = await Professor.findByIdAndDelete(req.params.id)
   res.redirect("/professor/lst")
})


//Edição

app.get('/professor/edt/:id', async (req, res) => {

const professor = await Professor.findById(req.params.id)

res.render("professor/edt", {professor})

})
app.post('/professor/edt/:id', async (req, res) => {

const professores = await Professor.findByIdAndUpdate(req.params.id, req.body)

res.render("professor/edtok")

})

//rota para pesquisar professor por nome
app.post('/professor/lst', async (req, res) => {
  const { pesquisar } = req.body;
  const professores = await Professor.find({
  nome: new RegExp('^' + pesquisar, 'i')
  });
  res.render("professor/lst", { professores });
})









app.get("/cadastro", (req, res) => {
  res.render("cadastro");
});

app.post("/cadastro", (req, res) => {
  res.render("cadastrook");
});

app.get("/lista", (req, res) => {
  res.render("lista");
});


app.listen(PORT, ()=>{
 console.log(
    `Servidor rodando em http://localhost:${PORT}`)
});