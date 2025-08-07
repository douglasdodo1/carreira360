"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Calendar, Clock, Video, Users, Plus, Edit, Trash2, ChevronLeft, ChevronRight, Filter } from 'lucide-react'
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [currentView, setCurrentView] = useState<"month" | "week" | "day">("month")
  const [showCreateEvent, setShowCreateEvent] = useState(false)
  const [showEventDetails, setShowEventDetails] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<any>(null)

  const [newEvent, setNewEvent] = useState({
    title: "",
    student: "",
    date: "",
    startTime: "",
    endTime: "",
    type: "session",
    description: "",
    meetingLink: ""
  })

  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Sessão React Hooks",
      student: "João Silva",
      studentEmail: "joao@email.com",
      date: "2024-01-29",
      startTime: "14:00",
      endTime: "15:30",
      type: "session",
      status: "confirmed",
      description: "Revisão de hooks avançados",
      meetingLink: "https://meet.google.com/abc-defg-hij",
      color: "blue"
    },
    {
      id: 2,
      title: "Workshop System Design",
      student: "Grupo Avançado",
      studentEmail: "",
      date: "2024-01-30",
      startTime: "10:00",
      endTime: "12:00",
      type: "workshop",
      status: "confirmed",
      description: "Workshop sobre arquitetura de sistemas",
      meetingLink: "https://meet.google.com/xyz-uvwx-yz",
      color: "green"
    },
    {
      id: 3,
      title: "Mentoria Carreira",
      student: "Maria Santos",
      studentEmail: "maria@email.com",
      date: "2024-01-29",
      startTime: "16:00",
      endTime: "17:00",
      type: "mentoring",
      status: "pending",
      description: "Orientação sobre transição de carreira",
      meetingLink: "https://meet.google.com/def-ghij-klm",
      color: "purple"
    },
    {
      id: 4,
      title: "Code Review",
      student: "Pedro Costa",
      studentEmail: "pedro@email.com",
      date: "2024-01-31",
      startTime: "09:00",
      endTime: "10:00",
      type: "review",
      status: "confirmed",
      description: "Revisão de código do projeto final",
      meetingLink: "https://meet.google.com/nop-qrst-uvw",
      color: "orange"
    },
    {
      id: 5,
      title: "Planejamento Mensal",
      student: "",
      studentEmail: "",
      date: "2024-02-01",
      startTime: "15:00",
      endTime: "16:00",
      type: "planning",
      status: "confirmed",
      description: "Planejamento de atividades do mês",
      meetingLink: "",
      color: "gray"
    }
  ])

  const todayEvents = events.filter(event => {
    const today = new Date().toISOString().split('T')[0]
    return event.date === today
  })

  const upcomingEvents = events.filter(event => {
    const eventDate = new Date(event.date)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    const nextWeek = new Date(today)
    nextWeek.setDate(nextWeek.getDate() + 7)
    
    return eventDate >= tomorrow && eventDate <= nextWeek
  }).slice(0, 5)

  const handleCreateEvent = () => {
    if (!newEvent.title || !newEvent.date || !newEvent.startTime || !newEvent.endTime) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha pelo menos título, data e horários",
        variant: "destructive"
      })
      return
    }

    const event = {
      id: events.length + 1,
      title: newEvent.title,
      student: newEvent.student || "Sem aluno",
      studentEmail: newEvent.student ? `${newEvent.student.toLowerCase().replace(' ', '.')}@email.com` : "",
      date: newEvent.date,
      startTime: newEvent.startTime,
      endTime: newEvent.endTime,
      type: newEvent.type,
      status: "confirmed" as const,
      description: newEvent.description,
      meetingLink: newEvent.meetingLink,
      color: newEvent.type === "session" ? "blue" : 
             newEvent.type === "workshop" ? "green" :
             newEvent.type === "mentoring" ? "purple" :
             newEvent.type === "review" ? "orange" : "gray"
    }

    setEvents(prev => [...prev, event])
    setNewEvent({
      title: "",
      student: "",
      date: "",
      startTime: "",
      endTime: "",
      type: "session",
      description: "",
      meetingLink: ""
    })
    setShowCreateEvent(false)

    toast({
      title: "Evento criado!",
      description: "Novo evento foi adicionado à sua agenda",
      duration: 3000
    })
  }

  const handleViewEvent = (event: any) => {
    setSelectedEvent(event)
    setShowEventDetails(true)
  }

  const handleDeleteEvent = (eventId: number) => {
    setEvents(prev => prev.filter(event => event.id !== eventId))
    setShowEventDetails(false)
    
    toast({
      title: "Evento excluído",
      description: "O evento foi removido da sua agenda",
      duration: 3000
    })
  }

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "session": return "bg-blue-500"
      case "workshop": return "bg-green-500"
      case "mentoring": return "bg-purple-500"
      case "review": return "bg-orange-500"
      case "planning": return "bg-gray-500"
      default: return "bg-blue-500"
    }
  }

  const getEventTypeText = (type: string) => {
    switch (type) {
      case "session": return "Sessão"
      case "workshop": return "Workshop"
      case "mentoring": return "Mentoria"
      case "review": return "Code Review"
      case "planning": return "Planejamento"
      default: return type
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "default"
      case "pending": return "outline"
      case "cancelled": return "destructive"
      default: return "secondary"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed": return "Confirmado"
      case "pending": return "Pendente"
      case "cancelled": return "Cancelado"
      default: return status
    }
  }

  const CreateEventDialog = () => (
    <Dialog open={showCreateEvent} onOpenChange={setShowCreateEvent}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Criar Novo Evento</DialogTitle>
          <DialogDescription>
            Adicione um novo evento à sua agenda
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="eventTitle">Título do Evento *</Label>
              <Input
                id="eventTitle"
                placeholder="Ex: Sessão React Hooks"
                value={newEvent.title}
                onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="eventType">Tipo de Evento</Label>
              <Select value={newEvent.type} onValueChange={(value) => setNewEvent(prev => ({ ...prev, type: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="session">Sessão Individual</SelectItem>
                  <SelectItem value="workshop">Workshop</SelectItem>
                  <SelectItem value="mentoring">Mentoria</SelectItem>
                  <SelectItem value="review">Code Review</SelectItem>
                  <SelectItem value="planning">Planejamento</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="eventStudent">Aluno (opcional)</Label>
            <Select value={newEvent.student} onValueChange={(value) => setNewEvent(prev => ({ ...prev, student: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o aluno" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Nenhum aluno</SelectItem>
                <SelectItem value="João Silva">João Silva</SelectItem>
                <SelectItem value="Maria Santos">Maria Santos</SelectItem>
                <SelectItem value="Pedro Costa">Pedro Costa</SelectItem>
                <SelectItem value="Ana Lima">Ana Lima</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="eventDate">Data *</Label>
              <Input
                id="eventDate"
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="startTime">Início *</Label>
              <Input
                id="startTime"
                type="time"
                value={newEvent.startTime}
                onChange={(e) => setNewEvent(prev => ({ ...prev, startTime: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endTime">Fim *</Label>
              <Input
                id="endTime"
                type="time"
                value={newEvent.endTime}
                onChange={(e) => setNewEvent(prev => ({ ...prev, endTime: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="meetingLink">Link da Reunião</Label>
            <Input
              id="meetingLink"
              placeholder="https://meet.google.com/..."
              value={newEvent.meetingLink}
              onChange={(e) => setNewEvent(prev => ({ ...prev, meetingLink: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="eventDescription">Descrição</Label>
            <Textarea
              id="eventDescription"
              placeholder="Detalhes sobre o evento..."
              value={newEvent.description}
              onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setShowCreateEvent(false)}>
            Cancelar
          </Button>
          <Button onClick={handleCreateEvent}>
            Criar Evento
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  const EventDetailsDialog = () => (
    <Dialog open={showEventDetails} onOpenChange={setShowEventDetails}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className={`w-4 h-4 rounded-full ${getEventTypeColor(selectedEvent?.type)}`}></div>
            <div>
              <h3 className="text-xl font-semibold">{selectedEvent?.title}</h3>
              <p className="text-muted-foreground">{getEventTypeText(selectedEvent?.type)}</p>
            </div>
          </DialogTitle>
        </DialogHeader>
        
        {selectedEvent && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Informações do Evento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{new Date(selectedEvent.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedEvent.startTime} - {selectedEvent.endTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedEvent.student || "Sem participante"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span>Status:</span>
                    <Badge variant={getStatusColor(selectedEvent.status)}>
                      {getStatusText(selectedEvent.status)}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
              
              {selectedEvent.student && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Participante</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          {selectedEvent.student.split(' ').map((n: string) => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{selectedEvent.student}</p>
                        <p className="text-xs text-muted-foreground">{selectedEvent.studentEmail}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
            
            {selectedEvent.description && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Descrição</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{selectedEvent.description}</p>
                </CardContent>
              </Card>
            )}
            
            {selectedEvent.meetingLink && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Link da Reunião</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Video className="h-4 w-4 text-muted-foreground" />
                    <a
                      href={selectedEvent.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-sm"
                    >
                      {selectedEvent.meetingLink}
                    </a>
                  </div>
                </CardContent>
              </Card>
            )}
            
            <div className="flex gap-2">
              <Button>
                <Edit className="h-4 w-4 mr-2" />
                Editar Evento
              </Button>
              <Button variant="outline" onClick={() => handleDeleteEvent(selectedEvent.id)}>
                <Trash2 className="h-4 w-4 mr-2" />
                Excluir
              </Button>
              {selectedEvent.meetingLink && (
                <Button variant="outline" asChild>
                  <a href={selectedEvent.meetingLink} target="_blank" rel="noopener noreferrer">
                    <Video className="h-4 w-4 mr-2" />
                    Entrar na Reunião
                  </a>
                </Button>
              )}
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
          <h1 className="text-3xl font-bold">Agenda</h1>
          <p className="text-muted-foreground">
            Gerencie seus compromissos e sessões
          </p>
        </div>
        <Button onClick={() => setShowCreateEvent(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Evento
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendário */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Calendário</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    Hoje
                  </Button>
                  <Button variant="outline" size="sm">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border w-full"
              />
            </CardContent>
          </Card>

          {/* Eventos do Dia Selecionado */}
          <Card>
            <CardHeader>
              <CardTitle>
                Eventos de {selectedDate?.toLocaleDateString('pt-BR') || 'Hoje'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {events
                  .filter(event => {
                    const eventDate = new Date(event.date).toDateString()
                    const selectedDateStr = selectedDate?.toDateString() || new Date().toDateString()
                    return eventDate === selectedDateStr
                  })
                  .map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                      onClick={() => handleViewEvent(event)}
                    >
                      <div className={`w-3 h-3 rounded-full ${getEventTypeColor(event.type)}`}></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{event.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {event.startTime} - {event.endTime}
                          {event.student && ` • ${event.student}`}
                        </p>
                      </div>
                      <Badge variant={getStatusColor(event.status)} className="text-xs">
                        {getStatusText(event.status)}
                      </Badge>
                    </div>
                  ))}
                {events.filter(event => {
                  const eventDate = new Date(event.date).toDateString()
                  const selectedDateStr = selectedDate?.toDateString() || new Date().toDateString()
                  return eventDate === selectedDateStr
                }).length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    Nenhum evento neste dia
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Eventos de Hoje */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Hoje</CardTitle>
              <CardDescription>
                {todayEvents.length} evento{todayEvents.length !== 1 ? 's' : ''}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todayEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-50"
                    onClick={() => handleViewEvent(event)}
                  >
                    <div className={`w-2 h-2 rounded-full ${getEventTypeColor(event.type)}`}></div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.startTime}</p>
                    </div>
                  </div>
                ))}
                {todayEvents.length === 0 && (
                  <p className="text-center text-muted-foreground py-4 text-sm">
                    Nenhum evento hoje
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Próximos Eventos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Próximos Eventos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-50"
                    onClick={() => handleViewEvent(event)}
                  >
                    <div className={`w-2 h-2 rounded-full ${getEventTypeColor(event.type)}`}></div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{event.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(event.date).toLocaleDateString('pt-BR')} • {event.startTime}
                      </p>
                    </div>
                  </div>
                ))}
                {upcomingEvents.length === 0 && (
                  <p className="text-center text-muted-foreground py-4 text-sm">
                    Nenhum evento próximo
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Estatísticas Rápidas */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Esta Semana</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Total de eventos</span>
                <span className="font-medium">{events.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Sessões individuais</span>
                <span className="font-medium">{events.filter(e => e.type === 'session').length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Workshops</span>
                <span className="font-medium">{events.filter(e => e.type === 'workshop').length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Horas agendadas</span>
                <span className="font-medium">
                  {events.reduce((total, event) => {
                    const start = new Date(`2024-01-01 ${event.startTime}`)
                    const end = new Date(`2024-01-01 ${event.endTime}`)
                    return total + (end.getTime() - start.getTime()) / (1000 * 60 * 60)
                  }, 0).toFixed(1)}h
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <CreateEventDialog />
      <EventDetailsDialog />
      <Toaster />
    </div>
  )
}
