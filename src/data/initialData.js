export const initialData = {
  usuarios: [
    // Professores
    {
      cpf: "11111111111",
      nome: "Prof. João",
      role: "professor",
      senha: "11111111111", // senha inicial = CPF
    },
    // Alunos
    {
      cpf: "22222222222",
      nome: "Ana Aluna",
      role: "aluno",
      senha: "22222222222",
      telefone: "",
      email: "",
      ra: "RA1001",
    },
    {
      cpf: "33333333333",
      nome: "João Aluno",
      role: "aluno",
      senha: "33333333333",
      telefone: "",
      email: "",
      ra: "RA1002",
    },
  ],
  aulas: [
    { id: 1, nome: "Matemática", descricao: "Aula de matemática básica" },
    { id: 2, nome: "História", descricao: "Aula de história geral" },
  ],
  grupos: [],
  tarefas: [
    {
      id: 1,
      titulo: "Exercício 1",
      descricao: "Resolver problemas de matemática",
      alunoCpf: "22222222222",
      status: "Pendente",
      aprovacaoProfessor: "Pendente",
    },
  ],
  disciplinas: [],
  chamadas: [],
};