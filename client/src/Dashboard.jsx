import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { ArrowRight, BarChart3, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import GoogleAuthProvider from "./GoogleAuthProvider";

const difficultyColorMap = {
  Easy: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  Medium:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  Hard: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
};

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [drills, setDrills] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/drills")
      .then((res) => res.json())
      .then(setDrills);
  }, []);

  // Handle Google login callback
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      // Optionally, fetch user info from backend with token
      setUser({ token });
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  if (!user) {
    return (
      <div className="space-y-6">
        <div className="flex justify-center mb-6">
          <GoogleAuthProvider
            onLogin={() => {
              window.location.href = "http://localhost:5000/api/auth/google";
            }}
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {drills.map((drill) => (
            <Card key={drill.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{drill.title}</CardTitle>
                <CardDescription className="flex items-center pt-1">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  <Badge
                    variant="outline"
                    className={difficultyColorMap[drill.difficulty]}
                  >
                    {drill.difficulty}
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {drill.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">
                  <a
                    href={`/drill/${drill.id}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    Start Drill <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }
  // If signed in, show quiz
  const [QuizWrapper, setQuizWrapper] = useState(null);

  useEffect(() => {
    import("./QuizWrapper").then((module) => {
      setQuizWrapper(() => module.default);
    });
  }, []);

  if (!QuizWrapper) {
    return <div>Loading...</div>;
  }

  return <QuizWrapper />;
}
