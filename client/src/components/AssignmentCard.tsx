import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Download, Trash2, Clock } from "lucide-react";

interface AssignmentCardProps {
  id: string;
  titulo: string;
  anoEscolar: string;
  unidadeTematica: string;
  tempoEstimado: number;
  dataGeracao: Date;
  onView?: (id: string) => void;
  onDownload?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function AssignmentCard({
  id,
  titulo,
  anoEscolar,
  unidadeTematica,
  tempoEstimado,
  dataGeracao,
  onView,
  onDownload,
  onDelete,
}: AssignmentCardProps) {
  const handleView = () => {
    console.log(`Viewing assignment ${id}`);
    onView?.(id);
  };

  const handleDownload = () => {
    console.log(`Downloading assignment ${id}`);
    onDownload?.(id);
  };

  const handleDelete = () => {
    console.log(`Deleting assignment ${id}`);
    onDelete?.(id);
  };

  return (
    <Card className="hover-elevate" data-testid={`card-assignment-${id}`}>
      <CardHeader className="space-y-2 pb-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-base line-clamp-2" data-testid="text-assignment-title">
            {titulo}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" data-testid="badge-grade">
            {anoEscolar}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="font-medium">Unidade:</span>
            <span data-testid="text-unit">{unidadeTematica}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span data-testid="text-time">{tempoEstimado} minutos</span>
          </div>
          <div className="text-xs text-muted-foreground" data-testid="text-date">
            Criado em {dataGeracao.toLocaleDateString("pt-BR")}
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2 pt-4 border-t">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-2"
          onClick={handleView}
          data-testid="button-view"
        >
          <Eye className="h-4 w-4" />
          Visualizar
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleDownload}
          data-testid="button-download"
        >
          <Download className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleDelete}
          data-testid="button-delete"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
