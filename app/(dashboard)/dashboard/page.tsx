"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { FileText, MessageSquare, Map, Linkedin, TrendingUp, Target, Clock, Award } from 'lucide-react'
import Link from "next/link"

import { useState, useEffect } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function Dashboard() {
  const [dashboardMetrics, setDashboardMetrics] = useState({
    curriculum: { completeness: 85, lastUpdate: "há 2 dias" },
    interviews: { completed: 12, lastSession: "há 2 dias", avgScore: 8.5 },
    roadmap: { completed: 7, total: 10, currentStep: "Testes unitários" },
    linkedin: { score: 92, status: "Otimizado", weeklyViews: 156 }
  })

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: "interview",
      title: "Simulação de entrevista concluída",
      description: "Perguntas sobre React Hooks - há 2 dias",
      color: "green"
    },
    {
      id: 2,
      type: "curriculum",
      title: "Currículo atualizado",
      description: "Adicionado projeto de e-commerce - há 3 dias",
      color: "blue"
    },
    {
      id: 3,
      type: "roadmap",
      title: "Roadmap atualizado",
      description: "Concluído módulo de TypeScript - há 5 dias",
      color: "purple"
    }
  ])

  const [quickActions, setQuickActions] = useState([
    { id: 1, title: "Fazer simulação rápida", description: "5 perguntas sobre React", action: "interview" },
    { id: 2, title: "Atualizar LinkedIn", description: "Adicionar nova habilidade", action: "linkedin" },
    { id: 3, title: "Continuar roadmap", description: "Próximo: Jest Testing", action: "roadmap" },
    { id: 4, title: "Revisar currículo", description: "Verificar sugestões da IA", action: "curriculum" }
  ])

  const executeQuickAction = (actionType: string) => {
    switch (actionType) {
      case "interview":
        toast({
          title: "Iniciando simulação rápida",
          description: "Preparando 5 perguntas sobre React...",
          duration: 3000
        })
        setTimeout(() => {
          // Simular conclusão
          setDashboardMetrics(prev => ({
            ...prev,
            interviews: {
              ...prev.interviews,
              completed: prev.interviews.completed + 1,
              lastSession: "agora"
            }
          }))

          addRecentActivity("interview", "Simulação rápida concluída", "5 perguntas sobre React - agora")
        }, 3000)
        break

      case "linkedin":
        toast({
          title: "Atualizando LinkedIn",
          description: "Adicionando nova habilidade ao perfil...",
          duration: 2000
        })
        setTimeout(() => {
          setDashboardMetrics(prev => ({
            ...prev,
            linkedin: {
              ...prev.linkedin,
              score: Math.min(prev.linkedin.score + 2, 100)
            }
          }))

          addRecentActivity("linkedin", "Perfil LinkedIn atualizado", "Nova habilidade adicionada - agora")
        }, 2000)
        break

      case "roadmap":
        toast({
          title: "Continuando roadmap",
          description: "Avançando para próxima etapa...",
          duration: 2000
        })
        setTimeout(() => {
          setDashboardMetrics(prev => ({
            ...prev,
            roadmap: {
              ...prev.roadmap,
              completed: Math.min(prev.roadmap.completed + 1, prev.roadmap.total),
              currentStep: "API Integration"
            }
          }))

          addRecentActivity("roadmap", "Etapa do roadmap concluída", "Jest Testing completado - agora")
        }, 2000)
        break

      case "curriculum":
        toast({
          title: "Revisando currículo",
          description: "Aplicando sugestões da IA...",
          duration: 2000
        })
        setTimeout(() => {
          setDashboardMetrics(prev => ({
            ...prev,
            curriculum: {
              ...prev.curriculum,
              completeness: Math.min(prev.curriculum.completeness + 5, 100),
              lastUpdate: "agora"
            }
          }))

          addRecentActivity("curriculum", "Currículo otimizado", "Sugestões da IA aplicadas - agora")
        }, 2000)
        break
    }
  }

  const addRecentActivity = (type: string, title: string, description: string) => {
    const colors = {
      interview: "green",
      curriculum: "blue",
      roadmap: "purple",
      linkedin: "yellow"
    }

    const newActivity = {
      id: Date.now(),
      type,
      title,
      description,
      color: colors[type as keyof typeof colors] || "gray"
    }

    setRecentActivity(prev => [newActivity, ...prev.slice(0, 4)])
  }

  const refreshMetrics = () => {
    toast({
      title: "Atualizando métricas",
      description: "Sincronizando dados mais recentes...",
      duration: 2000
    })

    setTimeout(() => {
      setDashboardMetrics(prev => ({
        curriculum: {
          ...prev.curriculum,
          completeness: Math.min(prev.curriculum.completeness + Math.floor(Math.random() * 3), 100)
        },
        interviews: {
          ...prev.interviews,
          avgScore: Math.min(prev.interviews.avgScore + Math.random() * 0.5, 10)
        },
        linkedin: {
          ...prev.linkedin,
          weeklyViews: prev.linkedin.weeklyViews + Math.floor(Math.random() * 20)
        },
        roadmap: prev.roadmap
      }))

      toast({
        title: "Métricas atualizadas",
        description: "Seus dados foram sincronizados com sucesso!",
        duration: 2000
      })
    }, 2000)
  }

  const generateInsight = () => {
    const insights = [
      "Você está 23% acima da média em simulações de entrevista!",
      "Seu perfil LinkedIn teve 45% mais visualizações esta semana.",
      "Parabéns! Você manteve consistência nos estudos por 7 dias seguidos.",
      "Sua pontuação em entrevistas técnicas melhorou 15% no último mês.",
      "Você está no top 10% dos usuários em completude de currículo!"
    ]

    const randomInsight = insights[Math.floor(Math.random() * insights.length)]

    toast({
      title: "💡 Insight Personalizado",
      description: randomInsight,
      duration: 6000
    })
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        // 20% chance a cada 30 segundos
        const updates = [
          () =>
            setDashboardMetrics(prev => ({
              ...prev,
              linkedin: { ...prev.linkedin, weeklyViews: prev.linkedin.weeklyViews + 1 }
            })),
          () => generateInsight()
        ]

        const randomUpdate = updates[Math.floor(Math.random() * updates.length)]
        randomUpdate()
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard - Carreira360</h1>
        <p className="text-muted-foreground">Acelere sua carreira em tecnologia com nossa plataforma completa</p>
      </div>

      {/* Cards de Progresso */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="cursor-pointer" onClick={() => toast({ title: "Currículo", description: "Detalhes do currículo" })}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Currículo</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardMetrics.curriculum.completeness}%</div>
            <p className="text-xs text-muted-foreground">Completude</p>
            <Progress value={dashboardMetrics.curriculum.completeness} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="cursor-pointer" onClick={() => toast({ title: "Entrevistas", description: "Detalhes das entrevistas" })}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Entrevistas</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardMetrics.interviews.completed}</div>
            <p className="text-xs text-muted-foreground">Simulações feitas</p>
            <div className="flex gap-1 mt-2">
              <Badge variant="secondary">React</Badge>
              <Badge variant="secondary">JS</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer" onClick={() => toast({ title: "Roadmap", description: "Detalhes do roadmap" })}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Roadmap</CardTitle>
            <Map className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardMetrics.roadmap.completed}/{dashboardMetrics.roadmap.total}</div>
            <p className="text-xs text-muted-foreground">Etapas concluídas</p>
            <Progress value={(dashboardMetrics.roadmap.completed / dashboardMetrics.roadmap.total) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="cursor-pointer" onClick={() => toast({ title: "LinkedIn", description: "Detalhes do LinkedIn" })}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">LinkedIn</CardTitle>
            <Linkedin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardMetrics.linkedin.score}</div>
            <p className="text-xs text-muted-foreground">Pontuação do perfil</p>
            <Badge variant="default" className="mt-2">
              {dashboardMetrics.linkedin.status}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Atalhos Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Criar Currículo
            </CardTitle>
            <CardDescription>Use nossa IA para criar um currículo otimizado para vagas de tecnologia</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Dados Pessoais</span>
                <Badge variant="default">Completo</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>Habilidades</span>
                <Badge variant="secondary">Pendente</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>Projetos</span>
                <Badge variant="secondary">Pendente</Badge>
              </div>
            </div>
            <Button asChild className="w-full">
              <Link href="/curriculo">Continuar Currículo</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Fazer Entrevista Simulada
            </CardTitle>
            <CardDescription>Pratique com perguntas reais e receba feedback da IA</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4" />
                <span>Última simulação: {dashboardMetrics.interviews.lastSession}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Target className="h-4 w-4" />
                <span>Foco: Perguntas técnicas React</span>
              </div>
            </div>
            <Button asChild className="w-full">
              <Link href="/entrevista">Iniciar Simulação</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Map className="h-5 w-5" />
              Acessar Roadmap
            </CardTitle>
            <CardDescription>Trilha personalizada baseada na vaga que você quer</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Frontend Developer</span>
                <Badge variant="default">
                  {Math.round((dashboardMetrics.roadmap.completed / dashboardMetrics.roadmap.total) * 100)}% completo
                </Badge>
              </div>
              <Progress value={(dashboardMetrics.roadmap.completed / dashboardMetrics.roadmap.total) * 100} />
              <p className="text-xs text-muted-foreground">Próximo: {dashboardMetrics.roadmap.currentStep}</p>
            </div>
            <Button asChild className="w-full">
              <Link href="/roadmap">Ver Roadmap</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Linkedin className="h-5 w-5" />
              Receber Mentoria LinkedIn
            </CardTitle>
            <CardDescription>Otimize seu perfil para ser encontrado por recrutadores</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span>Visibilidade: Alta</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Award className="h-4 w-4 text-blue-600" />
                <span>Pontuação: {dashboardMetrics.linkedin.score}/100</span>
              </div>
            </div>
            <Button asChild className="w-full">
              <Link href="/mentoria">Melhorar Perfil</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Atividade Recente */}
      <Card>
        <CardHeader>
          <CardTitle>Atividade Recente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map(activity => (
              <div className="flex items-center gap-3" key={activity.id}>
                <div className={`w-2 h-2 bg-${activity.color}-500 rounded-full`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Toaster />
    </div>
  )
}
