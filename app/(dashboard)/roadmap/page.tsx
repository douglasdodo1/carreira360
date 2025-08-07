"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Circle, Clock, Star, BookOpen, Video, FileText, Code, Trophy, Target, TrendingUp, Play } from 'lucide-react'
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function RoadmapPage() {
  const [selectedPath, setSelectedPath] = useState("frontend")
  const [completedSteps, setCompletedSteps] = useState([1, 2, 3, 4, 5])

  const roadmaps = {
    frontend: {
      title: "Frontend Developer",
      description: "Torne-se um desenvolvedor frontend completo",
      totalSteps: 12,
      estimatedTime: "6-8 meses",
      difficulty: "Intermediário",
      steps: [
        {
          id: 1,
          title: "HTML & CSS Fundamentals",
          description: "Aprenda os fundamentos de HTML5 e CSS3",
          type: "course",
          duration: "2 semanas",
          resources: ["Curso HTML/CSS", "Exercícios práticos", "Projeto portfolio"],
          completed: true
        },
        {
          id: 2,
          title: "JavaScript Essentials",
          description: "Domine JavaScript moderno (ES6+)",
          type: "course",
          duration: "3 semanas",
          resources: ["Curso JavaScript", "Algoritmos", "Projetos práticos"],
          completed: true
        },
        {
          id: 3,
          title: "React Fundamentals",
          description: "Aprenda React do zero ao avançado",
          type: "course",
          duration: "4 semanas",
          resources: ["Curso React", "Hooks", "Context API", "Projeto SPA"],
          completed: true
        },
        {
          id: 4,
          title: "TypeScript",
          description: "Adicione tipagem estática ao JavaScript",
          type: "course",
          duration: "2 semanas",
          resources: ["Curso TypeScript", "React + TypeScript", "Projeto tipado"],
          completed: true
        },
        {
          id: 5,
          title: "State Management",
          description: "Redux, Zustand e gerenciamento de estado",
          type: "course",
          duration: "2 semanas",
          resources: ["Redux Toolkit", "Zustand", "Context vs Redux"],
          completed: true
        },
        {
          id: 6,
          title: "Testing",
          description: "Testes unitários e de integração",
          type: "course",
          duration: "2 semanas",
          resources: ["Jest", "React Testing Library", "E2E com Cypress"],
          completed: false,
          current: true
        },
        {
          id: 7,
          title: "Next.js",
          description: "Framework React para produção",
          type: "course",
          duration: "3 semanas",
          resources: ["SSR/SSG", "API Routes", "App Router", "Deploy"],
          completed: false
        },
        {
          id: 8,
          title: "Styling Advanced",
          description: "Styled Components, Tailwind, CSS-in-JS",
          type: "course",
          duration: "2 semanas",
          resources: ["Tailwind CSS", "Styled Components", "Design Systems"],
          completed: false
        },
        {
          id: 9,
          title: "Performance Optimization",
          description: "Otimização e performance de aplicações",
          type: "course",
          duration: "2 semanas",
          resources: ["Code Splitting", "Lazy Loading", "Web Vitals"],
          completed: false
        },
        {
          id: 10,
          title: "Build Tools",
          description: "Webpack, Vite, bundlers modernos",
          type: "course",
          duration: "1 semana",
          resources: ["Webpack", "Vite", "ESBuild", "Configurações"],
          completed: false
        },
        {
          id: 11,
          title: "Portfolio Project",
          description: "Projeto completo para portfolio",
          type: "project",
          duration: "3 semanas",
          resources: ["Planejamento", "Desenvolvimento", "Deploy", "Documentação"],
          completed: false
        },
        {
          id: 12,
          title: "Interview Preparation",
          description: "Preparação para entrevistas técnicas",
          type: "interview",
          duration: "2 semanas",
          resources: ["Mock interviews", "Algoritmos", "System Design", "Behavioral"],
          completed: false
        }
      ]
    },
    backend: {
      title: "Backend Developer",
      description: "Desenvolva APIs robustas e escaláveis",
      totalSteps: 10,
      estimatedTime: "5-7 meses",
      difficulty: "Intermediário",
      steps: [
        {
          id: 1,
          title: "Node.js Fundamentals",
          description: "Aprenda Node.js do básico ao avançado",
          type: "course",
          duration: "3 semanas",
          resources: ["Node.js Core", "NPM", "Módulos", "Event Loop"],
          completed: false
        }
      ]
    },
    fullstack: {
      title: "Full Stack Developer",
      description: "Domine frontend e backend",
      totalSteps: 15,
      estimatedTime: "8-12 meses",
      difficulty: "Avançado",
      steps: [
        {
          id: 1,
          title: "Web Fundamentals",
          description: "Base sólida em desenvolvimento web",
          type: "course",
          duration: "4 semanas",
          resources: ["HTML/CSS/JS", "HTTP", "Browsers", "DevTools"],
          completed: false
        }
      ]
    }
  }

  const currentRoadmap = roadmaps[selectedPath as keyof typeof roadmaps]
  const completionPercentage = (completedSteps.length / currentRoadmap.totalSteps) * 100

  const handleCompleteStep = (stepId: number) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps(prev => [...prev, stepId])
      toast({
        title: "Etapa concluída! 🎉",
        description: "Parabéns! Você completou mais uma etapa do seu roadmap",
        duration: 3000
      })
    }
  }

  const handleStartStep = (stepId: number) => {
    toast({
      title: "Iniciando etapa",
      description: "Redirecionando para os materiais de estudo...",
      duration: 2000
    })
  }

  const getStepIcon = (step: any) => {
    if (step.completed) {
      return <CheckCircle className="h-6 w-6 text-green-600" />
    } else if (step.current) {
      return <Clock className="h-6 w-6 text-blue-600" />
    } else {
      return <Circle className="h-6 w-6 text-gray-400" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookOpen className="h-4 w-4" />
      case "project":
        return <Code className="h-4 w-4" />
      case "interview":
        return <Video className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "course":
        return "bg-blue-100 text-blue-600"
      case "project":
        return "bg-green-100 text-green-600"
      case "interview":
        return "bg-purple-100 text-purple-600"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Roadmap Personalizado</h1>
        <p className="text-muted-foreground">
          Trilha de aprendizado personalizada baseada nos seus objetivos
        </p>
      </div>

      {/* Seleção de Roadmap */}
      <Tabs value={selectedPath} onValueChange={setSelectedPath} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="frontend">Frontend</TabsTrigger>
          <TabsTrigger value="backend">Backend</TabsTrigger>
          <TabsTrigger value="fullstack">Full Stack</TabsTrigger>
        </TabsList>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Roadmap Steps */}
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      {currentRoadmap.title}
                    </CardTitle>
                    <CardDescription>{currentRoadmap.description}</CardDescription>
                  </div>
                  <Badge variant="outline">{currentRoadmap.difficulty}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progresso geral</span>
                    <span className="font-medium">{completedSteps.length}/{currentRoadmap.totalSteps} etapas</span>
                  </div>
                  <Progress value={completionPercentage} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{Math.round(completionPercentage)}% concluído</span>
                    <span>Tempo estimado: {currentRoadmap.estimatedTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Steps List */}
            <div className="space-y-4">
              {currentRoadmap.steps.map((step, index) => (
                <Card key={step.id} className={`${step.current ? 'ring-2 ring-blue-500' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {getStepIcon(step)}
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-full ${getTypeColor(step.type)}`}>
                              {getTypeIcon(step.type)}
                            </div>
                            <Badge variant="outline">{step.duration}</Badge>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-sm font-medium">Recursos de aprendizado:</p>
                          <div className="flex flex-wrap gap-2">
                            {step.resources.map((resource, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {resource}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {step.completed ? (
                            <Button variant="outline" disabled>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Concluído
                            </Button>
                          ) : step.current ? (
                            <Button onClick={() => handleStartStep(step.id)}>
                              <Play className="h-4 w-4 mr-2" />
                              Continuar
                            </Button>
                          ) : (
                            <Button variant="outline" disabled>
                              <Clock className="h-4 w-4 mr-2" />
                              Bloqueado
                            </Button>
                          )}
                          {!step.completed && (
                            <Button
                              variant="outline"
                              onClick={() => handleCompleteStep(step.id)}
                            >
                              Marcar como Concluído
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Conquistas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Primeira etapa concluída</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">5 etapas consecutivas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm">Meio caminho percorrido</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Estatísticas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Sequência atual</span>
                    <span className="font-medium">7 dias</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tempo total estudado</span>
                    <span className="font-medium">24h 30m</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Média por dia</span>
                    <span className="font-medium">1h 15m</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Próxima meta</span>
                    <span className="font-medium text-blue-600">50% completo</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Próximas Etapas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentRoadmap.steps
                  .filter(step => !step.completed)
                  .slice(0, 3)
                  .map((step) => (
                    <div key={step.id} className="p-3 border rounded-lg">
                      <h4 className="font-medium text-sm">{step.title}</h4>
                      <p className="text-xs text-muted-foreground">{step.duration}</p>
                    </div>
                  ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recursos Recomendados</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Documentação oficial</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="h-4 w-4 text-red-600" />
                    <span className="text-sm">Vídeos tutoriais</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Exercícios práticos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-purple-600" />
                    <span className="text-sm">Artigos técnicos</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Tabs>

      <Toaster />
    </div>
  )
}
