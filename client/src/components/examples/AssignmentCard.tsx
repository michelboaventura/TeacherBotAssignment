import AssignmentCard from "../AssignmentCard";

export default function AssignmentCardExample() {
  return (
    <div className="max-w-sm p-4">
      <AssignmentCard
        id="1"
        titulo="Adição com números até 1000"
        anoEscolar="2º ano"
        unidadeTematica="Números"
        tempoEstimado={40}
        dataGeracao={new Date()}
      />
    </div>
  );
}
