import AssignmentViewer from "../AssignmentViewer";

export default function AssignmentViewerExample() {
  const mockAssignment = {
    titulo: "Adição com números até 1000",
    anoEscolar: "2º ano",
    unidadeTematica: "Números",
    tempoEstimado: 40,
    questoes: [
      {
        numero: 1,
        enunciado: {
          texto: "João tinha 234 bolas de gude e ganhou mais 156. Quantas bolas de gude João tem agora?",
        },
      },
      {
        numero: 2,
        enunciado: {
          texto: "Em uma escola há 425 alunos no período da manhã e 378 no período da tarde. Quantos alunos há na escola?",
        },
      },
    ],
    gabarito: {
      respostas: [
        {
          questao: 1,
          respostaCompleta: "390 bolas de gude",
        },
        {
          questao: 2,
          respostaCompleta: "803 alunos",
        },
      ],
    },
    jsonData: {
      atividade: {
        metadados: {
          titulo: "Adição com números até 1000",
          anoEscolar: "2º ano",
        },
      },
    },
  };

  return (
    <AssignmentViewer
      assignment={mockAssignment}
      onClose={() => console.log("Close viewer")}
      onDownload={() => console.log("Download assignment")}
    />
  );
}
