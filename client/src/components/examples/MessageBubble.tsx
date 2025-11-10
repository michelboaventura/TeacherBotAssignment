import MessageBubble from "../MessageBubble";

export default function MessageBubbleExample() {
  return (
    <div className="space-y-4 p-4">
      <MessageBubble
        role="user"
        content="Preciso de uma atividade de adição para o 2º ano"
        timestamp={new Date(Date.now() - 60000)}
      />
      <MessageBubble
        role="assistant"
        content="Claro! Vou criar uma atividade de adição alinhada à BNCC para o 2º ano do Ensino Fundamental. A atividade terá exercícios adequados à faixa etária, com números até 1000."
        timestamp={new Date(Date.now() - 30000)}
      />
    </div>
  );
}
