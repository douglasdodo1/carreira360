"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, Play, Pause, RotateCcw, CheckCircle, Clock, Star, TrendingUp, Mic, MicOff, Video, VideoOff } from 'lucide-react'
import { useState, useEffect } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function EntrevistaPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [timeLeft, setTimeLeft] = useState(120) // 2 minutes
  const [sessionStarted, setSessionStarted] = useState(false)
  const [sessionCompleted, setSessionCompleted] = useState(false)
  const [answers, setAnswers] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState("react")
  const [difficulty, setDifficulty] = useState("intermediate")
  const [micEnabled, setMicEnabled] = useState(true)
  const [videoEnabled, setVideoEnabled] = useState(true)

  const categories = [
    { id: "react", name: "React", questions: 15 },
    { id: "javascript", name: "JavaScript", questions: 20 },
    { id: "nodejs", name: "Node.js", questions: 12 },
    { id: "python", name: "Python", questions: 18 },
    { id: "system-design", name: "System Design", questions: 8 },
    { id: "algorithms", name: "Algoritmos", questions: 25 }
  ]

  const questions = {
    react: [
      {
        id: 1,
        question: "Explique a diferença entre componentes funcionais e de classe no React.",
        difficulty: "intermediate",
        expectedTime: 120,
        hints: ["Pense em hooks", "Lifecycle methods", "Performance"]
      },
      {
        id: 2,
        question: "Como você implementaria um hook customizado para gerenciar estado local?",
        difficulty: "advanced",
        expectedTime: 180,
        hints: ["useState", "useEffect", "Reutilização"]
      },
      {
        id: 3,
        question: "O que é Virtual DOM e como ele funciona?",
        difficulty: "intermediate",
        expectedTime: 150,
        hints: ["Reconciliation", "Diffing algorithm", "Performance"]
      }
    ]
  }

  const currentQuestionData = questions[selectedCategory as keyof typeof questions]?.[currentQuestion]

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (sessionStarted && !sessionCompleted && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleNextQuestion()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [sessionStarted, sessionCompleted, timeLeft, currentQuestion])

  const startSession = () => {
    setSessionStarted(true)
    setCurrentQuestion(0)
    setAnswers([])
    setTimeLeft(currentQuestionData?.expectedTime || 120)
    
    toast({
      title: "Entrevista iniciada! 🎯",
      description: "Boa sorte! Responda com calma e seja detalhado.",
      duration: 3000
    })
  }

  const handleNextQuestion = () => {
    const totalQuestions = questions[selectedCategory as keyof typeof questions]?.length || 0
    
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1)
      setTimeLeft(questions[selectedCategory as keyof typeof questions]?.[currentQuestion + 1]?.expectedTime || 120)
      setAnswers(prev => [...prev, ""])
    } else {
      completeSession()
    }
  }

  const completeSession = () => {
    setSessionCompleted(true)
    setSessionStarted(false)
    setIsRecording(false)
    
    toast({
      title: "Entrevista concluída! 🎉",
      description: "Analisando suas respostas e gerando feedback...",
      duration: 4000
    })
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    toast({
      title: isRecording ? "Gravação pausada" : "Gravação iniciada",
      description: isRecording ? "Clique novamente para continuar" : "Sua resposta está sendo gravada",
      duration: 2000
    })
  }

  const restartSession = () => {
    setSessionStarted(false)
    setSessionCompleted(false)
    setCurrentQuestion(0)
    setAnswers([])
    setTimeLeft(120)
    setIsRecording(false)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!sessionStarted && !sessionCompleted) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Entrevista Simulada</h1>
          <p className="text-muted-foreground">
            Pratique com perguntas reais e receba feedback da IA
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurar Entrevista</CardTitle>
                <CardDescription>
                  Escolha a categoria e nível de dificuldade
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Categoria</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name} ({category.questions} perguntas)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Dificuldade</label>
                    <Select value={difficulty} onValueChange={setDifficulty}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Iniciante</SelectItem>
                        <SelectItem value="intermediate">Intermediário</SelectItem>
                        <SelectItem value="advanced">Avançado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Configurações de Gravação</h4>
                  <div className="flex items-center gap-4">
                    <Button
                      variant={micEnabled ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMicEnabled(!micEnabled)}
                    >
                      {micEnabled ? <Mic className="h-4 w-4 mr-2" /> : <MicOff className="h-4 w-4 mr-2" />}
                      Microfone
                    </Button>
                    <Button
                      variant={videoEnabled ? "default" : "outline"}
                      size="sm"
                      onClick={() => setVideoEnabled(!videoEnabled)}
                    >
                      {videoEnabled ? <Video className="h-4 w-4 mr-2" /> : <VideoOff className="h-4 w-4 mr-2" />}
                      Câmera
                    </Button>
                  </div>
                </div>

                <Button onClick={startSession} className="w-full" size="lg">
                  <Play className="h-4 w-4 mr-2" />
                  Iniciar Entrevista
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Como Funciona</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <MessageSquare className="h-6 w-6 text-blue-600" />
                    </div>
                    <h4 className="font-medium">Perguntas Reais</h4>
                    <p className="text-sm text-muted-foreground">
                      Baseadas em entrevistas de empresas reais
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Clock className="h-6 w-6 text-green-600" />
                    </div>
                    <h4 className="font-medium">Tempo Limitado</h4>
                    <p className="text-sm text-muted-foreground">
                      Simula a pressão de uma entrevista real
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Star className="h-6 w-6 text-purple-600" />
                    </div>
                    <h4 className="font-medium">Feedback IA</h4>
                    <p className="text-sm text-muted-foreground">
                      Análise detalhada das suas respostas
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Estatísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Entrevistas realizadas</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Pontuação média</span>
                    <span className="font-medium">8.5/10</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tempo médio</span>
                    <span className="font-medium">2m 15s</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Taxa de melhoria</span>
                    <span className="font-medium text-green-600">+23%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Últimas Entrevistas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { category: "React", score: 9.2, date: "Há 2 dias" },
                  { category: "JavaScript", score: 8.8, date: "Há 5 dias" },
                  { category: "Node.js", score: 7.5, date: "Há 1 semana" }
                ].map((interview, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <p className="font-medium text-sm">{interview.category}</p>
                      <p className="text-xs text-muted-foreground">{interview.date}</p>
                    </div>
                    <Badge variant="outline">
                      {interview.score}/10
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <Toaster />
      </div>
    )
  }

  if (sessionCompleted) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold">Entrevista Concluída!</h1>
          <p className="text-muted-foreground">
            Aqui está o seu feedback detalhado
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Análise Geral</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">8.7</div>
                    <p className="text-sm text-muted-foreground">Pontuação Geral</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">2m 45s</div>
                    <p className="text-sm text-muted-foreground">Tempo Médio</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">92%</div>
                    <p className="text-sm text-muted-foreground">Completude</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Feedback por Pergunta</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {questions[selectedCategory as keyof typeof questions]?.map((q, index) => (
                  <div key={q.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Pergunta {index + 1}</h4>
                      <Badge variant="outline">9.2/10</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{q.question}</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Resposta técnica precisa</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Boa estruturação da resposta</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm">Poderia dar mais exemplos práticos</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pontos Fortes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Conhecimento técnico sólido</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Comunicação clara</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Respostas bem estruturadas</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Áreas de Melhoria</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm">Mais exemplos práticos</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm">Gerenciamento de tempo</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Próximos Passos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" onClick={restartSession}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Nova Entrevista
                </Button>
                <Button variant="outline" className="w-full">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Agendar Mentoria
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <Toaster />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Entrevista em Andamento</h1>
          <p className="text-muted-foreground">
            Pergunta {currentQuestion + 1} de {questions[selectedCategory as keyof typeof questions]?.length}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-2xl font-bold">{formatTime(timeLeft)}</div>
            <p className="text-sm text-muted-foreground">Tempo restante</p>
          </div>
          <Button variant="outline" onClick={restartSession}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reiniciar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Pergunta {currentQuestion + 1}</CardTitle>
                  <CardDescription>
                    <Badge variant="outline">{currentQuestionData?.difficulty}</Badge>
                  </CardDescription>
                </div>
                <Progress 
                  value={((currentQuestion + 1) / (questions[selectedCategory as keyof typeof questions]?.length || 1)) * 100} 
                  className="w-32"
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-lg">{currentQuestionData?.question}</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Sua Resposta</label>
                <Textarea
                  placeholder="Digite sua resposta aqui ou use a gravação de voz..."
                  className="min-h-32"
                  value={answers[currentQuestion] || ""}
                  onChange={(e) => {
                    const newAnswers = [...answers]
                    newAnswers[currentQuestion] = e.target.value
                    setAnswers(newAnswers)
                  }}
                />
              </div>

              <div className="flex items-center gap-4">
                <Button
                  variant={isRecording ? "destructive" : "default"}
                  onClick={toggleRecording}
                >
                  {isRecording ? (
                    <>
                      <Pause className="h-4 w-4 mr-2" />
                      Pausar Gravação
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Gravar Resposta
                    </>
                  )}
                </Button>
                <Button onClick={handleNextQuestion}>
                  Próxima Pergunta
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Dicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {currentQuestionData?.hints.map((hint, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-sm">{hint}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Progresso</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Perguntas respondidas</span>
                  <span>{currentQuestion + 1}/{questions[selectedCategory as keyof typeof questions]?.length}</span>
                </div>
                <Progress value={((currentQuestion + 1) / (questions[selectedCategory as keyof typeof questions]?.length || 1)) * 100} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Tempo total usado</span>
                  <span>8m 32s</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Pontuação atual</span>
                  <span className="font-medium">8.5/10</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Toaster />
    </div>
  )
}
