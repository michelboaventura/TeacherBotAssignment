import { useState } from "react";
import Navigation from "@/components/Navigation";
import AssignmentCard from "@/components/AssignmentCard";
import AssignmentViewer from "@/components/AssignmentViewer";
import { Input } from "@/components/ui/input";
import { Search, BookOpen } from "lucide-react";

export default function BibliotecaPage() {
  //todo: remove mock functionality
  const [assignments] = useState([
    {
      id: "1",
      titulo: "Adição com números até 1000",
      anoEscolar: "2º ano",
      unidadeTematica: "Números",
      tempoEstimado: 40,
      dataGeracao: new Date(Date.now() - 86400000),
    },
    {
      id: "2",
      titulo: "Figuras Geométricas Planas",
      anoEscolar: "5º ano",
      unidadeTematica: "Geometria",
      tempoEstimado: 50,
      dataGeracao: new Date(Date.now() - 172800000),
    },
    {
      id: "3",
      titulo: "Multiplicação - Tabuada do 5",
      anoEscolar: "3º ano",
      unidadeTematica: "Números",
      tempoEstimado: 35,
      dataGeracao: new Date(Date.now() - 259200000),
    },
  ]);

  const [viewingAssignment, setViewingAssignment] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAssignments = assignments.filter((assignment) =>
    assignment.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    assignment.anoEscolar.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const mockAssignmentData = {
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
    ],
    gabarito: {
      respostas: [
        {
          questao: 1,
          respostaCompleta: "390 bolas de gude",
        },
      ],
    },
    jsonData: { atividade: { metadados: { titulo: "Adição com números até 1000" } } },
  };

  return (
    <div className="flex flex-col h-screen">
      <Navigation userName="Maria Silva" userEmail="maria.silva@escola.com.br" />

      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6 space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold" data-testid="text-page-title">
              Biblioteca de Atividades
            </h1>
            <p className="text-muted-foreground">
              Gerencie todas as suas atividades criadas
            </p>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar atividades..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>

          {filteredAssignments.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAssignments.map((assignment) => (
                <AssignmentCard
                  key={assignment.id}
                  {...assignment}
                  onView={(id) => setViewingAssignment(id)}
                  onDownload={(id) => console.log("Download", id)}
                  onDelete={(id) => console.log("Delete", id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="font-semibold text-lg mb-2">Nenhuma atividade encontrada</h3>
              <p className="text-sm text-muted-foreground">
                {searchQuery
                  ? "Tente buscar com outros termos"
                  : "Crie sua primeira atividade no chat"}
              </p>
            </div>
          )}
        </div>
      </div>

      {viewingAssignment && (
        <AssignmentViewer
          assignment={mockAssignmentData}
          onClose={() => setViewingAssignment(null)}
          onDownload={() => console.log("Download from viewer")}
        />
      )}
    </div>
  );
}
