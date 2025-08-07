"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Filter, UserCheck, UserX, Eye, MessageSquare, Calendar, Download, Mail, Phone, MapPin, GraduationCap, Clock, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedStudent, setSelectedStudent] = useState<any>(null)
  const [showStudentDetails, setShowStudentDetails] = useState(false)

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "João Silva",
      email: "joao@email.com",
      phone: "(11) 99999-9999",
      city: "São Paulo, SP",
      joinDate: "2024-01-15",
      sessions: 12,
      totalHours: 18,
      progress: 75,
      status: "active",
      lastActivity: "2 horas atrás",
      level: "Júnior",
      interests: ["React", "JavaScript", "Node.js"],
      goals: "Conseguir uma vaga como Frontend Developer",
      nextSession: "2024-01-30 14:00",
      completedCourses: 3,
      avgRating: 4.8,
      totalSpent: 1440
    },
    {
      id: 2,
      name: "Maria Santos",
      email: "maria@email.com",
      phone: "(11) 88888-8888",
      city: "Rio de Janeiro, RJ",
      joinDate: "2024-01-20",
      sessions: 8,
      totalHours: 12,
      progress: 45,
      status: "active",
      lastActivity: "1 dia atrás",
      level: "Iniciante",
      interests: ["Python", "Data Science", "Machine Learning"],
      goals: "Transição de carreira para Data Science",
      nextSession: "2024-01-31 16:00",
      completedCourses: 1,
      avgRating: 4.9,
      totalSpent: 960
    },
    {
      id: 3,
      name: "Pedro Costa",
      email: "pedro@email.com",
      phone: "(11) 77777-7777",
      city: "Belo Horizonte, MG",
      joinDate: "2024-02-01",
      sessions: 3,
      totalHours: 4.5,
      progress: 20,
      status: "inactive",
      lastActivity: "1 semana atrás",
      level: "Iniciante",
      interests: ["Java", "Spring Boot", "Backend"],
      goals: "Primeira vaga como desenvolvedor",
      nextSession: null,
      completedCourses: 0,
      avgRating: 4.5,
      totalSpent: 360
    },
    {
      id: 4,
      name: "Ana Lima",
      email: "ana@email.com",
      phone: "(11) 66666-6666",
      city: "Curitiba, PR",
      joinDate: "2024-01-10",
      sessions: 15,
      totalHours: 22.5,
      progress: 90,
      status: "active",
      lastActivity: "30 min atrás",
      level: "Pleno",
      interests: ["React", "TypeScript", "System Design"],
      goals: "Promoção para Tech Lead",
      nextSession: "2024-01-29 10:00",
      completedCourses: 5,
      avgRating: 4.9,
      totalSpent: 1800
    },
    {
      id: 5,
      name: "Carlos Mendes",
      email: "carlos@email.com",
      phone: "(11) 55555-5555",
      city: "Porto Alegre, RS",
      joinDate: "2024-01-25",
      sessions: 6,
      totalHours: 9,
      progress: 35,
      status: "pending",
      lastActivity: "3 dias atrás",
      level: "Júnior",
      interests: ["Vue.js", "Nuxt", "Frontend"],
      goals: "Especialização em Vue.js",
      nextSession: "2024-02-01 15:00",
      completedCourses: 1,
      avgRating: 4.6,
      totalSpent: 720
    }
  ])

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || student.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleApproveStudent = (studentId: number) => {
    setStudents(prev => prev.map(student => 
      student.id === studentId 
        ? { ...student, status: "active" }
        : student
    ))
    
    toast({
      title: "Aluno aprovado",
      description: "O aluno foi aprovado e pode acessar a plataforma",
      duration: 3000
    })
  }

  const handleSuspendStudent = (studentId: number) => {
    setStudents(prev => prev.map(student => 
      student.id === studentId 
        ? { ...student, status: "suspended" }
        : student
    ))
    
    toast({
      title: "Aluno suspenso",
      description: "O acesso do aluno foi temporariamente suspenso",
      duration: 3000
    })
  }

  const handleViewStudent = (student: any) => {
    setSelectedStudent(student)
    setShowStudentDetails(true)
  }

  const sendMessage = (studentId: number) => {
    toast({
      title: "Mensagem enviada",
      description: "Sua mensagem foi enviada para o aluno",
      duration: 3000
    })
  }

  const scheduleSession = (studentId: number) => {
    toast({
      title: "Sessão agendada",
      description: "Nova sessão foi agendada com o aluno",
      duration: 3000
    })
  }

  const exportData = () => {
    toast({
      title: "Exportando dados",
      description: "Relatório de alunos será baixado em instantes...",
      duration: 3000
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "default"
      case "inactive": return "secondary"
      case "suspended": return "destructive"
      case "pending": return "outline"
      default: return "secondary"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active": return "Ativo"
      case "inactive": return "Inativo"
      case "suspended": return "Suspenso"
      case "pending": return "Pendente"
      default: return status
    }
  }

  const StudentDetailsDialog = () => (
    <Dialog open={showStudentDetails} onOpenChange={setShowStudentDetails}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                {selectedStudent?.name.split(' ').map((n: string) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-semibold">{selectedStudent?.name}</h3>
              <p className="text-muted-foreground">{selectedStudent?.email}</p>
            </div>
          </DialogTitle>
        </DialogHeader>
        
        {selectedStudent && (
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              <TabsTrigger value="progress">Progresso</TabsTrigger>
              <TabsTrigger value="sessions">Sessões</TabsTrigger>
              <TabsTrigger value="contact">Contato</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Sessões Realizadas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{selectedStudent.sessions}</div>
                    <p className="text-xs text-muted-foreground">{selectedStudent.totalHours}h total</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Progresso Geral</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{selectedStudent.progress}%</div>
                    <Progress value={selectedStudent.progress} className="mt-2" />
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Avaliação Média</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{selectedStudent.avgRating}</div>
                    <p className="text-xs text-muted-foreground">de 5 estrelas</p>
                  </CardContent>
                </Card>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Informações Pessoais</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Nível: {selectedStudent.level}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{selectedStudent.city}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Cadastro: {new Date(selectedStudent.joinDate).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Última atividade: {selectedStudent.lastActivity}</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Objetivos e Interesses</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-medium mb-2">Objetivo:</p>
                      <p className="text-sm text-muted-foreground">{selectedStudent.goals}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Interesses:</p>
                      <div className="flex flex-wrap gap-1">
                        {selectedStudent.interests.map((interest: string) => (
                          <Badge key={interest} variant="secondary" className="text-xs">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="progress" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Estatísticas de Aprendizado</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Cursos Concluídos</span>
                        <span className="font-medium">{selectedStudent.completedCourses}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Horas de Estudo</span>
                        <span className="font-medium">{selectedStudent.totalHours}h</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Sessões Realizadas</span>
                        <span className="font-medium">{selectedStudent.sessions}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Investimento Total</span>
                        <span className="font-medium text-green-600">R$ {selectedStudent.totalSpent}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Progresso por Área</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Conhecimento Técnico</span>
                          <span>85%</span>
                        </div>
                        <Progress value={85} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Soft Skills</span>
                          <span>70%</span>
                        </div>
                        <Progress value={70} />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Preparação para Entrevistas</span>
                          <span>60%</span>
                        </div>
                        <Progress value={60} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="sessions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Histórico de Sessões</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { date: "2024-01-25", topic: "React Hooks", duration: "1h 30min", rating: 5 },
                      { date: "2024-01-22", topic: "JavaScript ES6", duration: "1h", rating: 4 },
                      { date: "2024-01-18", topic: "System Design", duration: "2h", rating: 5 },
                      { date: "2024-01-15", topic: "Algoritmos", duration: "1h 15min", rating: 4 }
                    ].map((session, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{session.topic}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(session.date).toLocaleDateString('pt-BR')} • {session.duration}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-sm">{session.rating}</span>
                          <span className="text-yellow-500">★</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="contact" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Informações de Contato</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{selectedStudent.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{selectedStudent.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{selectedStudent.city}</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Ações Rápidas</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full" onClick={() => sendMessage(selectedStudent.id)}>
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Enviar Mensagem
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => scheduleSession(selectedStudent.id)}>
                      <Calendar className="h-4 w-4 mr-2" />
                      Agendar Sessão
                    </Button>
                    {selectedStudent.nextSession && (
                      <div className="p-2 bg-blue-50 rounded text-sm">
                        <p className="font-medium">Próxima sessão:</p>
                        <p>{new Date(selectedStudent.nextSession).toLocaleString('pt-BR')}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Alunos</h1>
          <p className="text-muted-foreground">
            {filteredStudents.length} alunos encontrados
          </p>
        </div>
        <Button onClick={exportData}>
          <Download className="h-4 w-4 mr-2" />
          Exportar Dados
        </Button>
      </div>

      {/* Métricas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length}</div>
            <p className="text-xs text-muted-foreground">
              {students.filter(s => s.status === "active").length} ativos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pendentes Aprovação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {students.filter(s => s.status === "pending").length}
            </div>
            <p className="text-xs text-muted-foreground">Aguardando revisão</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Retenção</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">87%</div>
            <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Receita por Aluno</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ 1.2k</div>
            <p className="text-xs text-muted-foreground">Média mensal</p>
          </CardContent>
        </Card>
      </div>

      {/* Filtros e Busca */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Buscar por nome ou email..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filtrar por status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os Status</SelectItem>
            <SelectItem value="active">Ativos</SelectItem>
            <SelectItem value="inactive">Inativos</SelectItem>
            <SelectItem value="suspended">Suspensos</SelectItem>
            <SelectItem value="pending">Pendentes</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Lista de Alunos */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr className="text-left">
                  <th className="p-4 font-medium">Aluno</th>
                  <th className="p-4 font-medium">Nível</th>
                  <th className="p-4 font-medium">Sessões</th>
                  <th className="p-4 font-medium">Progresso</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Última Atividade</th>
                  <th className="p-4 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="outline">{student.level}</Badge>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium">{student.sessions}</p>
                        <p className="text-xs text-muted-foreground">{student.totalHours}h total</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Progress value={student.progress} className="w-16" />
                        <span className="text-sm">{student.progress}%</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant={getStatusColor(student.status)}>
                        {getStatusText(student.status)}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {student.lastActivity}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="ghost" onClick={() => handleViewStudent(student)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => sendMessage(student.id)}>
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                        {student.status === "pending" && (
                          <Button size="sm" variant="ghost" onClick={() => handleApproveStudent(student.id)}>
                            <UserCheck className="h-4 w-4 text-green-600" />
                          </Button>
                        )}
                        {student.status === "active" && (
                          <Button size="sm" variant="ghost" onClick={() => handleSuspendStudent(student.id)}>
                            <UserX className="h-4 w-4 text-red-600" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <StudentDetailsDialog />
      <Toaster />
    </div>
  )
}
