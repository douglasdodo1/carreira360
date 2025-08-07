"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Calendar, Clock, Video, Star, DollarSign, TrendingUp, Users, MessageSquare, Plus, Edit, Trash2, Eye, Filter, Download } from 'lucide-react'
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SessionsPage() {
  const [selectedDate, setSelectedDate] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showCreateSession, setShowCreateSession] = useState(false)
  const [showSessionDetails, setShowSessionDetails] = useState(false)
  const [selectedSession, setSelectedSession] = useState<any>(null)

  const [newSession, setNewSession] = useState({
    student: "",
    date: "",
    time: "",
    duration: "60",
    topic: "",
    notes: "",
    price: "150"
  })

  const [sessions, setSessions] = useState([
    {
      id: 1,
      student: "João Silva",
      studentEmail: "joao@email.com",
      date: "2024-01-29",
      time: "14:00",
      duration: 60,
      topic: "React Hooks Avançados",
      status: "scheduled",
      price: 150,
      rating: null,
      notes: "Revisar useCallback e useMemo",
      studentLevel: "Júnior",
      sessionType: "individual"
    },
    {
      id: 2,
      student: "Maria Santos",
      studentEmail: "maria@email.com",
      date: "2024-01-28",
      time: "16:00",
      duration: 90,
      topic: "System Design Interview",
      status: "completed",
      price: 200,
      rating: 5,
      notes: "Excelente progresso em arquitetura de sistemas",
      studentLevel: "Pleno",
      sessionType: "individual"
    },
    {
      id: 3,
      student: "Pedro Costa",
      studentEmail: "pedro@email.com",
      date: "2024-01-27",
      time: "10:00",
      duration: 45,
      topic: "JavaScript Fundamentals",
      status: "completed",
      price: 120,
      rating: 4,
      notes: "Precisa praticar mais async/await",
      studentLevel: "Iniciante",
      sessionType: "individual"
    },
    {
      id: 4,
      student: "Ana Lima",
      studentEmail: "ana@email.com",
      date: "2024-01-30",
      time: "09:00",
      duration: 120,
      topic: "Code Review e Boas Práticas",
      status: "scheduled",
      price: 250,
      rating: null,
      notes: "Sessão focada em clean code",
      studentLevel: "Sênior",
      sessionType: "individual"
    },
    {
      id: 5,
      student: "Carlos Mendes",
      studentEmail: "carlos@email.com",
      date: "2024-01-26",
      time: "15:30",
      duration: 60,
      topic: "Vue.js Components",
      status: "cancelled",
      price: 150,
      rating: null,
      notes: "Cancelado pelo aluno",
      studentLevel: "Júnior",
      sessionType: "individual"
    }
  ])

  const filteredSessions = sessions.filter(session => {
    const matchesDate = selectedDate === "all" || session.date === selectedDate
    const matchesStatus = statusFilter === "all" || session.status === statusFilter
    return matchesDate && matchesStatus
  })

  const handleCreateSession = () => {
    if (!newSession.student || !newSession.date || !newSession.time || !newSession.topic) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive"
      })
      return
    }

    const session = {
      id: sessions.length + 1,
      student: newSession.student,
      studentEmail: `${newSession.student.toLowerCase().replace(' ', '.')}@email.com`,
      date: newSession.date,
      time: newSession.time,
      duration: parseInt(newSession.duration),
      topic: newSession.topic,
      status: "scheduled" as const,
      price: parseInt(newSession.price),
      rating: null,
      notes: newSession.notes,
      studentLevel: "Júnior",
      sessionType: "individual" as const
    }

    setSessions(prev => [...prev, session])
    setNewSession({
      student: "",
      date: "",
      time: "",
      duration: "60",
      topic: "",
      notes: "",
      price: "150"
    })
    setShowCreateSession(false)

    toast({
      title: "Sessão criada!",
      description: "Nova sessão foi agendada com sucesso",
      duration: 3000
    })
  }

  const handleCompleteSession = (sessionId: number) => {
    setSessions(prev => prev.map(session =>
      session.id === sessionId
        ? { ...session, status: "completed" as const }
        : session
    ))

    toast({
      title: "Sessão concluída",
      description: "A sessão foi marcada como concluída",
      duration: 3000
    })
  }

  const handleCancelSession = (sessionId: number) => {
    setSessions(prev => prev.map(session =>
      session.id === sessionId
        ? { ...session, status: "cancelled" as const }
        : session
    ))

    toast({
      title: "Sessão cancelada",
      description: "A sessão foi cancelada",
      duration: 3000
    })
  }

  const handleViewSession = (session: any) => {
    setSelectedSession(session)
    setShowSessionDetails(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "default"
      case "completed": return "secondary"
      case "cancelled": return "destructive"
      case "in-progress": return "outline"
      default: return "secondary"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "scheduled": return "Agendada"
      case "completed": return "Concluída"
      case "cancelled": return "Cancelada"
      case "in-progress": return "Em Andamento"
      default: return status
    }
  }

  const totalRevenue = sessions
    .filter(s => s.status === "completed")
    .reduce((sum, s) => sum + s.price, 0)

  const avgRating = sessions
    .filter(s => s.rating)
    .reduce((sum, s, _, arr) => sum + (s.rating || 0) / arr.length, 0)

  const CreateSessionDialog = () => (
    <Dialog open={showCreateSession} onOpenChange={setShowCreateSession}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Agendar Nova Sessão</DialogTitle>
          <DialogDescription>
            Preencha os detalhes da nova sessão de mentoria
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="student">Aluno *</Label>
              <Select value={newSession.student} onValueChange={(value) => setNewSession(prev => ({ ...prev, student: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o aluno" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="João Silva">João Silva</SelectItem>
                  <SelectItem value="Maria Santos">Maria Santos</SelectItem>
                  <SelectItem value="Pedro Costa">Pedro Costa</SelectItem>
                  <SelectItem value="Ana Lima">Ana Lima</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="topic">Tópico *</Label>
              <Input
                id="topic"
                placeholder="Ex: React Hooks"
                value={newSession.topic}
                onChange={(e) => setNewSession(prev => ({ ...prev, topic: e.target.value }))}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Data *</Label>
              <Input
                id="date"
                type="date"
                value={newSession.date}
                onChange={(e) => setNewSession(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Horário *</Label>
              <Input
                id="time"
                type="time"
                value={newSession.time}
                onChange={(e) => setNewSession(prev => ({ ...prev, time: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duração (min)</Label>
              <Select value={newSession.duration} onValueChange={(value) => setNewSession(prev => ({ ...prev, duration: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 min</SelectItem>
                  <SelectItem value="45">45 min</SelectItem>
                  <SelectItem value="60">60 min</SelectItem>
                  <SelectItem value="90">90 min</SelectItem>
                  <SelectItem value="120">120 min</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Valor (R$)</Label>
              <Input
                id="price"
                placeholder="150"
                value={newSession.price}
                onChange={(e) => setNewSession(prev => ({ ...prev, price: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Observações</Label>
            <Textarea
              id="notes"
              placeholder="Notas sobre a sessão..."
              value={newSession.notes}
              onChange={(e) => setNewSession(prev => ({ ...prev, notes: e.target.value }))}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setShowCreateSession(false)}>
            Cancelar
          </Button>
          <Button onClick={handleCreateSession}>
            Agendar Sessão
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  const SessionDetailsDialog = () => (
    <Dialog open={showSessionDetails} onOpenChange={setShowSessionDetails}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-blue-100 text-blue-600">
                {selectedSession?.student.split(' ').map((n: string) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-semibold">{selectedSession?.topic}</h3>
              <p className="text-muted-foreground">{selectedSession?.student}</p>
            </div>
          </DialogTitle>
        </DialogHeader>
        
        {selectedSession && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Informações da Sessão</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Data:</span>
                    <span>{new Date(selectedSession.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Horário:</span>
                    <span>{selectedSession.time}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Duração:</span>
                    <span>{selectedSession.duration} min</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Status:</span>
                    <Badge variant={getStatusColor(selectedSession.status)}>
                      {getStatusText(selectedSession.status)}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Detalhes Financeiros</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Valor:</span>
                    <span className="font-medium text-green-600">R$ {selectedSession.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tipo:</span>
                    <span className="capitalize">{selectedSession.sessionType}</span>
                  </div>
                  {selectedSession.rating && (
                    <div className="flex justify-between text-sm">
                      <span>Avaliação:</span>
                      <div className="flex items-center gap-1">
                        <span>{selectedSession.rating}</span>
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            
            {selectedSession.notes && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Observações</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{selectedSession.notes}</p>
                </CardContent>
              </Card>
            )}
            
            <div className="flex gap-2">
              {selectedSession.status === "scheduled" && (
                <>
                  <Button onClick={() => handleCompleteSession(selectedSession.id)}>
                    Marcar como Concluída
                  </Button>
                  <Button variant="outline" onClick={() => handleCancelSession(selectedSession.id)}>
                    Cancelar Sessão
                  </Button>
                </>
              )}
              <Button variant="outline">
                <MessageSquare className="h-4 w-4 mr-2" />
                Enviar Mensagem
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sessões de Mentoria</h1>
          <p className="text-muted-foreground">
            Gerencie suas sessões e acompanhe o histórico
          </p>
        </div>
        <Button onClick={() => setShowCreateSession(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Nova Sessão
        </Button>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Sessões Hoje</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {sessions.filter(s => s.date === new Date().toISOString().split('T')[0]).length}
            </div>
            <p className="text-xs text-muted-foreground">
              {sessions.filter(s => s.date === new Date().toISOString().split('T')[0] && s.status === "completed").length} concluídas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Receita do Mês</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-green-600">+18% vs mês anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">
              Baseado em {sessions.filter(s => s.rating).length} avaliações
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conclusão</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((sessions.filter(s => s.status === "completed").length / sessions.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <div className="flex items-center gap-4">
        <Select value={selectedDate} onValueChange={setSelectedDate}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filtrar por data" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Datas</SelectItem>
            <SelectItem value="2024-01-29">Hoje</SelectItem>
            <SelectItem value="2024-01-28">Ontem</SelectItem>
            <SelectItem value="2024-01-30">Amanhã</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filtrar por status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os Status</SelectItem>
            <SelectItem value="scheduled">Agendadas</SelectItem>
            <SelectItem value="completed">Concluídas</SelectItem>
            <SelectItem value="cancelled">Canceladas</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </Button>
      </div>

      {/* Lista de Sessões */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr className="text-left">
                  <th className="p-4 font-medium">Aluno</th>
                  <th className="p-4 font-medium">Tópico</th>
                  <th className="p-4 font-medium">Data/Hora</th>
                  <th className="p-4 font-medium">Duração</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Avaliação</th>
                  <th className="p-4 font-medium">Valor</th>
                  <th className="p-4 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredSessions.map((session) => (
                  <tr key={session.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                            {session.student.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{session.student}</p>
                          <p className="text-xs text-muted-foreground">{session.studentLevel}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="font-medium text-sm">{session.topic}</p>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="text-sm">{new Date(session.date).toLocaleDateString('pt-BR')}</p>
                        <p className="text-xs text-muted-foreground">{session.time}</p>
                      </div>
                    </td>
                    <td className="p-4 text-sm">{session.duration} min</td>
                    <td className="p-4">
                      <Badge variant={getStatusColor(session.status)}>
                        {getStatusText(session.status)}
                      </Badge>
                    </td>
                    <td className="p-4">
                      {session.rating ? (
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm">{session.rating}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">-</span>
                      )}
                    </td>
                    <td className="p-4 font-medium text-green-600">R$ {session.price}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="ghost" onClick={() => handleViewSession(session)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                        {session.status === "scheduled" && (
                          <Button size="sm" variant="ghost" onClick={() => handleCancelSession(session.id)}>
                            <Trash2 className="h-4 w-4 text-red-600" />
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

      <CreateSessionDialog />
      <SessionDetailsDialog />
      <Toaster />
    </div>
  )
}
