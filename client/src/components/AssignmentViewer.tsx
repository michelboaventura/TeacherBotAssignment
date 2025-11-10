import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, X } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface AssignmentData {
  titulo: string;
  anoEscolar: string;
  unidadeTematica: string;
  tempoEstimado: number;
  questoes: Array<{
    numero: number;
    enunciado: { texto: string };
  }>;
  gabarito: {
    respostas: Array<{
      questao: number;
      respostaCompleta: string;
    }>;
  };
  jsonData: any;
}

interface AssignmentViewerProps {
  assignment: AssignmentData;
  onClose: () => void;
  onDownload: () => void;
}

export default function AssignmentViewer({ assignment, onClose, onDownload }: AssignmentViewerProps) {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] flex flex-col">
        <CardHeader className="border-b">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2 flex-1">
              <CardTitle data-testid="text-viewer-title">{assignment.titulo}</CardTitle>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{assignment.anoEscolar}</Badge>
                <Badge variant="outline">{assignment.unidadeTematica}</Badge>
                <Badge variant="outline">{assignment.tempoEstimado} min</Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={onDownload}
                data-testid="button-download-viewer"
              >
                <Download className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                data-testid="button-close-viewer"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <Tabs defaultValue="preview" className="flex-1 flex flex-col min-h-0">
          <div className="px-6 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="preview" data-testid="tab-preview">
                Visualização
              </TabsTrigger>
              <TabsTrigger value="answer-key" data-testid="tab-answer-key">
                Gabarito
              </TabsTrigger>
              <TabsTrigger value="json" data-testid="tab-json">
                JSON
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="preview" className="flex-1 min-h-0 mt-0">
            <ScrollArea className="h-full">
              <CardContent className="p-6 space-y-6">
                {assignment.questoes.map((questao) => (
                  <div key={questao.numero} className="space-y-2">
                    <h4 className="font-semibold">Questão {questao.numero}</h4>
                    <p className="text-sm">{questao.enunciado.texto}</p>
                  </div>
                ))}
              </CardContent>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="answer-key" className="flex-1 min-h-0 mt-0">
            <ScrollArea className="h-full">
              <CardContent className="p-6 space-y-4">
                {assignment.gabarito.respostas.map((resposta) => (
                  <div key={resposta.questao} className="space-y-1">
                    <h4 className="font-semibold text-sm">Questão {resposta.questao}</h4>
                    <p className="text-sm text-muted-foreground">{resposta.respostaCompleta}</p>
                  </div>
                ))}
              </CardContent>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="json" className="flex-1 min-h-0 mt-0">
            <ScrollArea className="h-full">
              <CardContent className="p-6">
                <pre className="text-xs bg-muted p-4 rounded-md overflow-x-auto">
                  <code>{JSON.stringify(assignment.jsonData, null, 2)}</code>
                </pre>
              </CardContent>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
