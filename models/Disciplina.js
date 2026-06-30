import conexao from "../config/conexao.js";

const DisciplinaSchema = new conexao.Schema({
  nome: String,
  carga_horaria: Number,
  semestre: Number,
  professor_responsavel: String,
  sala: String
});

const Disciplina = conexao.model("Disciplina", DisciplinaSchema);

export default Disciplina;