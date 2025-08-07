"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Calendar, BookOpen, TrendingUp, Clock, Star, DollarSign, Activity, MessageSquare, Award, ChevronRight, BarChart3 } from 'lucide-react'

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d")

  // Dados mockados para o dashboard
  const metrics = {
    totalStudents: 247,
    activeStudents: 189,
    totalSessions: 156,
    completedSessions: 142,
    revenue: 15420,
    rating: 4.8,
    responseTime: "2h",
    completionRate: 91
  }

  const recentActivities = [
    {
      id: 1,
      type: "session",
      student: "Ana Silva",
      action: "Completou sessão de Frontend",
      time: "2 horas atrás",
      status: "completed"
    },
    {
      id: 2,
      type: "enrollment",
      student: "Carlos Santos",
      action: "Se inscreveu no curso React",
      time: "4 horas atrás",
      status: "new"
    },
    {
      id: 3,
      type: "feedback",
      student: "Maria Costa",
      action: "Deixou avaliação 5 estrelas",
      time: "6 horas atrás",
      status: "positive"
    },
    {
      id: 4,
      type: "session",
      student: "João Oliveira",
      action: "Agendou mentoria para amanhã",
      time: "8 horas atrás",
      status: "scheduled"
    }
  ]

  const upcomingSessions = [
    {
      id: 1,
      student: "Pedro Lima",
      topic: "Preparação para entrevista Google",
      time: "14:00",
      date: "Hoje",
      type: "Entrevista Mock"
    },
    {
      id: 2,
      student: "Laura Mendes",
      topic: "Review de currículo",
      time: "16:30",
      date: "Hoje",
      type: "Consultoria"
    },
    {
      id: 3,
      student: "Rafael Costa",
      topic: "Roadmap Backend",
      time: "09:00",
      date: "Amanhã",
      type: "Mentoria"
    }
  ]

  const topCourses = [
    {
      name: "React Avançado",
      students: 45,
      completion: 87,
      rating: 4.9
    },
    {
      name: "Node.js Completo",
      students: 38,
      completion: 92,
      rating: 4.8
    },
    {
      name: "Preparação para FAANG",
      students: 32,
      completion: 78,
      rating: 4.9
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Administrativo</h1>
          <p className="text-muted-foreground">
            Visão geral da sua atividade como instrutor
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <BarChart3 className="h-4 w-4 mr-2" />
            Relatório Completo
          </Button>
          <Button size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Agendar Sessão
          </Button>
        </div>
      </div>

      {/* Métricas Principais */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalStudents}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sessões Concluídas</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.completedSessions}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8%</span> vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {metrics.revenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+23%</span> vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.rating}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+0.2</span> vs mês anterior
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs de Conteúdo */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="sessions">Sessões</TabsTrigger>
          <TabsTrigger value="courses">Cursos</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            {/* Atividades Recentes */}
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Atividades Recentes</CardTitle>
                <CardDescription>
                  Últimas atividades dos seus alunos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {activity.type === "session" && (
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <Calendar className="h-4 w-4 text-blue-600" />
                          </div>
                        )}
                        {activity.type === "enrollment" && (
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <BookOpen className="h-4 w-4 text-green-600" />
                          </div>
                        )}
                        {activity.type === "feedback" && (
                          <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                            <Star className="h-4 w-4 text-yellow-600" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          {activity.student}
                        </p>
                        <p className="text-sm text-gray-500">
                          {activity.action}
                        </p>
                      </div>
                      <div className="flex-shrink-0 text-sm text-gray-500">
                        {activity.time}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Próximas Sessões */}
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Próximas Sessões</CardTitle>
                <CardDescription>
                  Suas sessões agendadas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingSessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{session.student}</p>
                        <p className="text-xs text-muted-foreground">{session.topic}</p>
                        <Badge variant="outline" className="text-xs">
                          {session.type}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{session.time}</p>
                        <p className="text-xs text-muted-foreground">{session.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Ver Todas as Sessões
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sessions" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Estatísticas de Sessões</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Taxa de Conclusão</span>
                  <span className="text-sm font-medium">{metrics.completionRate}%</span>
                </div>
                <Progress value={metrics.completionRate} className="h-2" />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Tempo Médio de Resposta</span>
                  <span className="text-sm font-medium">{metrics.responseTime}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Sessões Este Mês</span>
                  <span className="text-sm font-medium">{metrics.totalSessions}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">Avaliação Média</span>
                  </div>
                  <span className="text-sm font-medium">{metrics.rating}/5.0</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Alunos Ativos</span>
                  </div>
                  <span className="text-sm font-medium">{metrics.activeStudents}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Taxa de Retenção</span>
                  </div>
                  <span className="text-sm font-medium">94%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cursos Mais Populares</CardTitle>
              <CardDescription>
                Performance dos seus cursos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topCourses.map((course, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium">{course.name}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>{course.students} alunos</span>
                        <span>{course.completion}% conclusão</span>
                        <div className="flex items-center">
                          <Star className="h-3 w-3 text-yellow-500 mr-1" />
                          {course.rating}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Ver Detalhes
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Crescimento Mensal</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                    <p>Gráfico de crescimento seria exibido aqui</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribuição por Categoria</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Activity className="h-12 w-12 mx-auto mb-2" />
                    <p>Gráfico de pizza seria exibido aqui</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
