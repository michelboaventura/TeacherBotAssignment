import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

export default function LoginPage() {
  const handleLogin = () => {
    console.log("Login with Replit triggered");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4 text-center">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BookOpen className="h-8 w-8" />
            </div>
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl" data-testid="text-login-title">
              Gerador de Atividades de Matemática
            </CardTitle>
            <CardDescription data-testid="text-login-description">
              Crie atividades personalizadas alinhadas à BNCC usando inteligência artificial
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground text-center">
              Entre com sua conta para começar a criar atividades de matemática personalizadas para seus alunos.
            </p>
          </div>

          <Button
            onClick={handleLogin}
            className="w-full"
            size="lg"
            data-testid="button-login"
          >
            Entrar com Replit
          </Button>

          <div className="pt-4 border-t">
            <div className="space-y-2 text-xs text-muted-foreground">
              <p className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary"></span>
                Atividades alinhadas à BNCC
              </p>
              <p className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary"></span>
                Geração por IA em linguagem natural
              </p>
              <p className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary"></span>
                Biblioteca de atividades salvas
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
