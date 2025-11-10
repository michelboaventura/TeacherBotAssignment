import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoginPage from "@/pages/LoginPage";
import ChatPage from "@/pages/ChatPage";
import BibliotecaPage from "@/pages/BibliotecaPage";

function Router() {
  //todo: remove mock functionality - Replace with actual auth check
  const isAuthenticated = true;

  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      <Route path="/chat">
        {isAuthenticated ? <ChatPage /> : <Redirect to="/login" />}
      </Route>
      <Route path="/biblioteca">
        {isAuthenticated ? <BibliotecaPage /> : <Redirect to="/login" />}
      </Route>
      <Route path="/">
        {isAuthenticated ? <Redirect to="/chat" /> : <Redirect to="/login" />}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
