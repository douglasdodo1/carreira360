"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Video, Star, Clock, CalendarIcon, User, MessageSquare, DollarSign, Filter, Search } from 'lucide-react'
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function EntrevistaMentorPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedMentor, setSelectedMentor] = useState<any>(null)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [filterSpecialty, setFilterSpecialty] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    duration: "60",
    topic: "",
    description: "",
    type: "interview"
  })

  const [mentors, setMentors] = useState([
    {
      id: 1,
      name: "Ana Silva",
      title: "Senior Frontend Developer",
      company: "Google",
      experience: "8 anos",
      rating: 4.9,
      reviews: 127,
      hourlyRate: 150,
      specialties: ["React", "TypeScript", "System Design", "Leadership"],
      avatar: "AS",
      bio: "Senior Frontend Developer no Google com 8 anos de experiência. Especialista em React, TypeScript e arquitetura de sistemas.",
      availability: ["2024-01-29", "2024-01-30", "2024-02-01"],
      languages: ["Português", "Inglês"],
      timezone: "GMT-3"
    },
    {
      id: 2,
      name: "Carlos Mendes",
      title: "Tech Lead",
      company: "Microsoft",
      experience: "10 anos",
      rating: 4.8,
      reviews: 89,
      hourlyRate: 180,
      specialties: ["Node.js", "Python", "AWS", "Team Management"],
      avatar: "CM",
      bio: "Tech Lead na Microsoft com foco em backend e cloud computing. Mentor experiente em transições de carreira.",
      availability: ["2024-01-29", "2024-01-31", "2024-02-02"],
      languages: ["Português", "Inglês", "Espanhol"],
      timezone: "GMT-3"
    },
    {
      id: 3,
      name: "Mariana Costa",
      title: "Principal Engineer",
      company: "Netflix",
      experience: "12 anos",
      rating: 4.9,
      reviews: 156,
      hourlyRate: 200,
      specialties: ["System Design", "Microservices", "Scala", "Data Engineering"],
      avatar: "MC",
      bio: "Principal Engineer na Netflix, especialista em sistemas distribuídos e arquitetura de dados em larga escala.",
      availability: ["2024-01-30", "2024-02-01", "2024-02-03"],
      languages: ["Português", "Inglês"],
      timezone: "GMT-3"
    },
    {
      id: 4,
      name: "Roberto Lima",
      title: "Engineering Manager",
      company: "Uber",
      experience: "15 anos",
      rating: 4.7,
      reviews: 203,
      hourlyRate: 220,
      specialties: ["Leadership", "Product Management", "Mobile", "Team Building"],
      avatar: "RL",
      bio: "Engineering Manager no Uber com vasta experiência em liderança técnica e desenvolvimento de produtos.",
      availability: ["2024-01-29", "2024-02-01", "2024-02-04"],
      languages: ["Português", "Inglês"],
      timezone: "GMT-3"
    }
  ])

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesSpecialty = filterSpecialty === "all" || 
                            mentor.specialties.some(s => s.toLowerCase().includes(filterSpecialty.toLowerCase()))
    
    return matchesSearch && matchesSpecialty
  })

  const handleBookSession = (mentor: any) => {
    setSelectedMentor(mentor)
    setShowBookingModal(true)
  }

  const confirmBooking = () => {
    if (!bookingData.date || !bookingData.time || !bookingData.topic) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha data, horário e tópico da sessão",
        variant: "destructive"
      })
      return
    }

    setShowBookingModal(false)
    setBookingData({
      date: "",
      time: "",
      duration: "60",
      topic: "",
      description: "",
      type: "interview"
    })

    toast({
      title: "Sessão agendada com sucesso! 🎉",
      description: `Sua entrevista com ${selectedMentor?.name} foi confirmada`,
      duration: 4000
    })
  }

  const specialties = ["React", "Node.js", "Python", "System Design", "Leadership", "Mobile", "AWS", "TypeScript"]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Entrevista com Mentor</h1>
        <p className="text-muted-foreground">
          Agende uma sessão individual com mentores experientes de grandes empresas
        </p>
      </div>

      {/* Filtros */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Buscar por mentor, empresa ou tecnologia..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={filterSpecialty} onValueChange={setFilterSpecialty}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filtrar por especialidade" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as especialidades</SelectItem>
            {specialties.map(specialty => (
              <SelectItem key={specialty} value={specialty.toLowerCase()}>
                {specialty}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Lista de Mentores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentors.map((mentor) => (
          <Card key={mentor.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                    {mentor.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{mentor.name}</h3>
                  <p className="text-sm text-muted-foreground">{mentor.title}</p>
                  <p className="text-sm font-medium">{mentor.company}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="font-medium">{mentor.rating}</span>
                  <span className="text-sm text-muted-foreground">({mentor.reviews})</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-green-600">R$ {mentor.hourlyRate}/h</div>
                  <div className="text-xs text-muted-foreground">{mentor.experience}</div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2">
                {mentor.bio}
              </p>

              <div className="space-y-2">
                <p className="text-sm font-medium">Especialidades:</p>
                <div className="flex flex-wrap gap-1">
                  {mentor.specialties.slice(0, 3).map((specialty) => (
                    <Badge key={specialty} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                  {mentor.specialties.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{mentor.specialties.length - 3}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  <span>Disponível hoje</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  <span>{mentor.languages.join(", ")}</span>
                </div>
              </div>

              <Button onClick={() => handleBookSession(mentor)} className="w-full">
                <Video className="h-4 w-4 mr-2" />
                Agendar Sessão
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Seção de Benefícios */}
      <Card>
        <CardHeader>
          <CardTitle>Por que escolher mentoria individual?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium mb-2">Feedback Personalizado</h4>
              <p className="text-sm text-muted-foreground">
                Receba feedback específico sobre suas respostas e pontos de melhoria
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-medium mb-2">Experiência Real</h4>
              <p className="text-sm text-muted-foreground">
                Mentores que trabalham em grandes empresas de tecnologia
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="font-medium mb-2">Horário Flexível</h4>
              <p className="text-sm text-muted-foreground">
                Agende nos horários que funcionam melhor para você
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modal de Agendamento */}
      <Dialog open={showBookingModal} onOpenChange={setShowBookingModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback className="bg-blue-100 text-blue-600">
                  {selectedMentor?.avatar}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-semibold">Agendar com {selectedMentor?.name}</h3>
                <p className="text-muted-foreground">{selectedMentor?.title} • {selectedMentor?.company}</p>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sessionDate">Data da Sessão</Label>
                <Input
                  id="sessionDate"
                  type="date"
                  value={bookingData.date}
                  onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sessionTime">Horário</Label>
                <Select value={bookingData.time} onValueChange={(value) => setBookingData(prev => ({ ...prev, time: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o horário" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">09:00</SelectItem>
                    <SelectItem value="10:00">10:00</SelectItem>
                    <SelectItem value="11:00">11:00</SelectItem>
                    <SelectItem value="14:00">14:00</SelectItem>
                    <SelectItem value="15:00">15:00</SelectItem>
                    <SelectItem value="16:00">16:00</SelectItem>
                    <SelectItem value="17:00">17:00</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duração</Label>
                <Select value={bookingData.duration} onValueChange={(value) => setBookingData(prev => ({ ...prev, duration: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 minutos</SelectItem>
                    <SelectItem value="60">60 minutos</SelectItem>
                    <SelectItem value="90">90 minutos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sessionType">Tipo de Sessão</Label>
                <Select value={bookingData.type} onValueChange={(value) => setBookingData(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="interview">Entrevista Simulada</SelectItem>
                    <SelectItem value="code-review">Code Review</SelectItem>
                    <SelectItem value="career">Mentoria de Carreira</SelectItem>
                    <SelectItem value="technical">Discussão Técnica</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="topic">Tópico Principal</Label>
              <Input
                id="topic"
                placeholder="Ex: Entrevista para vaga de React Developer"
                value={bookingData.topic}
                onChange={(e) => setBookingData(prev => ({ ...prev, topic: e.target.value }))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Descrição (opcional)</Label>
              <Textarea
                id="description"
                placeholder="Descreva o que você gostaria de focar na sessão..."
                value={bookingData.description}
                onChange={(e) => setBookingData(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Valor da Sessão</p>
                  <p className="text-sm text-muted-foreground">
                    {bookingData.duration} minutos • R$ {selectedMentor?.hourlyRate}/hora
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">
                    R$ {Math.round((selectedMentor?.hourlyRate || 0) * (parseInt(bookingData.duration) / 60))}
                  </div>
                  <p className="text-sm text-muted-foreground">Total</p>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBookingModal(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmBooking}>
              <DollarSign className="h-4 w-4 mr-2" />
              Confirmar Agendamento
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  )
}
