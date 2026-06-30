import conexao from "../config/conexao.js";

const ProfessorSchema = new conexao.Schema({
  nome: String,
  formacao: String
});

const Professor = conexao.model("Professor", ProfessorSchema);

export default Professor;