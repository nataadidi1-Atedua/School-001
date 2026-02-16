
import React, { useState } from 'react';
import { Student, School } from '../types';

interface DirectionViewProps {
  students: Student[];
  schools: School[];
  currentSchool: School;
  onUpdateSchool: (school: School) => void;
  onAddSchool: (school: School) => void;
}

interface AgendaItem {
  time: string;
  event: string;
  type: string;
}

const DirectionView: React.FC<DirectionViewProps> = ({ 
  students, 
  schools,
  currentSchool, 
  onUpdateSchool, 
  onAddSchool 
}) => {
  const [agenda, setAgenda] = useState<AgendaItem[]>([
    { time: '09:00', event: 'Reunião com Coordenadores', type: 'Work' },
    { time: '11:30', event: 'Auditoria de Secretaria', type: 'Admin' },
    { time: '14:00', event: 'Encontro com Pais', type: 'Social' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ time: '', event: '', type: 'Work' });
  
  // School Management States
  const [isAddSchoolModalOpen, setIsAddSchoolModalOpen] = useState(false);
  const [isEditSchoolModalOpen, setIsEditSchoolModalOpen] = useState(false);
  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(null);
  const [schoolForm, setSchoolForm] = useState({ name: '', location: '', type: '' });

  // Submenu states
  const [activeMenu, setActiveMenu] = useState<'director' | 'pedagogical' | 'institutional' | null>(null);

  const EDU_SMART_URL = "https://aistudio.google.com/app/apps/drive/1KvwDek0KMY2YJOiaSSAsxOv3PrglWmG7?showPreview=true&showAssistant=true";

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEvent.time && newEvent.event) {
      setAgenda([...agenda, newEvent].sort((a, b) => a.time.localeCompare(b.time)));
      setNewEvent({ time: '', event: '', type: 'Work' });
      setShowForm(false);
    }
  };

  const handleSaveNewSchool = (e: React.FormEvent) => {
    e.preventDefault();
    const newSchool: School = {
      id: `S${Date.now()}`,
      name: schoolForm.name,
      location: schoolForm.location,
      type: schoolForm.type || 'Primária'
    };
    onAddSchool(newSchool);
    setIsAddSchoolModalOpen(false);
    setSchoolForm({ name: '', location: '', type: '' });
  };

  const handleSaveEditSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSchoolId) return;
    
    onUpdateSchool({
      id: selectedSchoolId,
      name: schoolForm.name,
      location: schoolForm.location,
      type: schoolForm.type
    });
    setIsEditSchoolModalOpen(false);
    setSelectedSchoolId(null);
  };

  const openEditModal = (school: School) => {
    setSelectedSchoolId(school.id);
    setSchoolForm({
      name: school.name,
      location: school.location,
      type: school.type
    });
    setIsEditSchoolModalOpen(true);
  };

  const openAddModal = () => {
    setSchoolForm({ name: '', location: '', type: '' });
    setIsAddSchoolModalOpen(true);
  };

  // Categories for the School Director
  const directorCategories = [
    {
      title: "Recursos Humanos",
      color: "bg-blue-500",
      actions: [
        { label: "Adicionar Professor", icon: "fa-chalkboard-user", color: "text-blue-600", onClick: () => {} },
        { label: "Adicionar Secretário(a)", icon: "fa-file-signature", color: "text-indigo-600", onClick: () => {} },
        { label: "Assiduidade Staff", icon: "fa-user-clock", color: "text-cyan-600", onClick: () => {} },
        { label: "Avaliação Docente", icon: "fa-ranking-star", color: "text-blue-500", onClick: () => {} },
      ]
    },
    {
      title: "Institucional",
      color: "bg-amber-500",
      actions: [
        { label: "Nova Unidade Escolar", icon: "fa-school-flag", color: "text-amber-600", onClick: openAddModal },
        { label: "Editar Dados Escola", icon: "fa-pen-to-square", color: "text-slate-600", onClick: () => setActiveMenu('institutional') },
        { label: "Estatutos & Normas", icon: "fa-gavel", color: "text-amber-700", onClick: () => {} },
        { label: "Parcerias Académicas", icon: "fa-handshake", color: "text-amber-500", onClick: () => {} },
      ]
    },
    {
      title: "Operações & Agenda",
      color: "bg-rose-500",
      actions: [
        { label: "Agendar Reunião", icon: "fa-calendar-plus", color: "text-rose-600", onClick: () => {} },
        { label: "Calendário Escolar", icon: "fa-calendar-days", color: "text-rose-500", onClick: () => {} },
        { label: "Gestão de Eventos", icon: "fa-bullhorn", color: "text-pink-600", onClick: () => {} },
        { label: "Planos de Emergência", icon: "fa-shield-heart", color: "text-rose-700", onClick: () => {} },
      ]
    },
    {
      title: "Supervisão Pedagógica",
      color: "bg-emerald-500",
      actions: [
        { label: "Revisão Curricular", icon: "fa-book-open", color: "text-emerald-600", onClick: () => {} },
        { label: "Conselho de Notas", icon: "fa-users-viewfinder", color: "text-emerald-700", onClick: () => {} },
        { label: "Observação de Aulas", icon: "fa-eye", color: "text-emerald-500", onClick: () => {} },
        { label: "Bolsas de Estudo", icon: "fa-graduation-cap", color: "text-emerald-800", onClick: () => {} },
      ]
    }
  ];

  // Categories for the Pedagogical Director
  const pedagogicalCategories = [
    {
      title: "Gestão de Avaliação",
      color: "bg-emerald-500",
      actions: [
        { label: "Lançar Notas/Médias", icon: "fa-spell-check", color: "text-emerald-600", onClick: () => {} },
        { label: "Calendário de Provas", icon: "fa-calendar-check", color: "text-teal-600", onClick: () => {} },
        { label: "Planos de Recuperação", icon: "fa-briefcase-medical", color: "text-emerald-500", onClick: () => {} },
      ]
    },
    {
      title: "Acompanhamento Docente",
      color: "bg-emerald-400",
      actions: [
        { label: "Registar Observação Aula", icon: "fa-magnifying-glass-chart", color: "text-emerald-700", onClick: () => {} },
        { label: "Validar Planos de Aula", icon: "fa-check-double", color: "text-emerald-600", onClick: () => {} },
        { label: "Formação Pedagógica", icon: "fa-chalkboard-user", color: "text-emerald-800", onClick: () => {} },
      ]
    }
  ];

  return (
    <div className="p-4 lg:p-8 space-y-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Painel Institucional</h2>
          <p className="text-slate-500 text-sm italic">"A educação é o fundamento da liberdade."</p>
        </div>
        <div className="flex gap-3">
          <button className="p-2 bg-white border rounded-xl text-slate-600 hover:shadow-sm transition-all">
            <i className="fa-solid fa-envelope-open-text"></i>
          </button>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-slate-900/20 active:scale-95 transition-all">Relatório Mensal</button>
        </div>
      </div>

      {/* Management Team Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
        <button 
          onClick={() => setActiveMenu(activeMenu === 'director' ? null : 'director')}
          className={`bg-white p-6 rounded-[32px] shadow-sm border text-left flex items-center gap-5 group transition-all duration-300 ${activeMenu === 'director' ? 'ring-4 ring-blue-500/10 border-blue-200' : 'hover:border-blue-500/30'}`}
        >
          <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <i className="fa-solid fa-user-tie"></i>
          </div>
          <div className="flex-1">
            <h4 className="text-[10px] font-black uppercase text-blue-600 tracking-widest mb-1">Director(a) Escolar</h4>
            <div className="flex items-center justify-between">
              <p className="text-lg font-black text-slate-800">Admin Central</p>
              <i className={`fa-solid fa-chevron-down text-xs text-slate-300 transition-transform duration-300 ${activeMenu === 'director' ? 'rotate-180 text-blue-500' : ''}`}></i>
            </div>
            <p className="text-xs text-slate-400">Gestão administrativa e RH.</p>
          </div>
        </button>

        <button 
          onClick={() => setActiveMenu(activeMenu === 'pedagogical' ? null : 'pedagogical')}
          className={`bg-white p-6 rounded-[32px] shadow-sm border text-left flex items-center gap-5 group transition-all duration-300 ${activeMenu === 'pedagogical' ? 'ring-4 ring-emerald-500/10 border-emerald-200' : 'hover:border-emerald-500/30'}`}
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <i className="fa-solid fa-book-open-reader"></i>
          </div>
          <div className="flex-1">
            <h4 className="text-[10px] font-black uppercase text-emerald-600 tracking-widest mb-1">Director(a) Pedagógico</h4>
            <div className="flex items-center justify-between">
              <p className="text-lg font-black text-slate-800">Coordenação</p>
              <i className={`fa-solid fa-chevron-down text-xs text-slate-300 transition-transform duration-300 ${activeMenu === 'pedagogical' ? 'rotate-180 text-emerald-500' : ''}`}></i>
            </div>
            <p className="text-xs text-slate-400">Gestão de ensino e alunos.</p>
          </div>
        </button>

        <button 
          onClick={() => setActiveMenu(activeMenu === 'institutional' ? null : 'institutional')}
          className={`bg-white p-6 rounded-[32px] shadow-sm border text-left flex items-center gap-5 group transition-all duration-300 ${activeMenu === 'institutional' ? 'ring-4 ring-amber-500/10 border-amber-200' : 'hover:border-amber-500/30'}`}
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <i className="fa-solid fa-school-flag"></i>
          </div>
          <div className="flex-1">
            <h4 className="text-[10px] font-black uppercase text-amber-600 tracking-widest mb-1">Institucional</h4>
            <div className="flex items-center justify-between">
              <p className="text-lg font-black text-slate-800">Gestão de Unidades</p>
              <i className={`fa-solid fa-chevron-down text-xs text-slate-300 transition-transform duration-300 ${activeMenu === 'institutional' ? 'rotate-180 text-amber-500' : ''}`}></i>
            </div>
            <p className="text-xs text-slate-400">Gerir nomes e locais das escolas.</p>
          </div>
        </button>

        {/* Submenu Overlay for School Director */}
        {activeMenu === 'director' && (
          <div className="absolute top-full left-0 right-0 mt-4 z-20 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-white rounded-[40px] shadow-2xl border border-blue-50 p-8 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {directorCategories.map((category, catIdx) => (
                  <div key={catIdx} className="space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className={`w-2 h-2 rounded-full ${category.color}`}></div>
                      <h5 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">{category.title}</h5>
                    </div>
                    <div className="space-y-3">
                      {category.actions.map((action, actionIdx) => (
                        <button 
                          key={actionIdx} 
                          onClick={action.onClick}
                          className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300 group shadow-sm active:scale-95"
                        >
                          <div className={`w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:bg-slate-800 transition-colors ${action.color}`}>
                            <i className={`fa-solid ${action.icon} text-sm`}></i>
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-wider text-left leading-tight">{action.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Submenu Overlay for Institutional Management */}
        {activeMenu === 'institutional' && (
          <div className="absolute top-full left-0 right-0 mt-4 z-20 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-white rounded-[40px] shadow-2xl border border-amber-50 p-8 overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-black text-slate-800 tracking-tight">Gestão de Unidades Académicas</h3>
                  <p className="text-xs text-slate-400">Permite editar os nomes e dados das escolas cadastradas no ambiente.</p>
                </div>
                <button 
                  onClick={openAddModal}
                  className="bg-amber-600 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-amber-700 transition-all active:scale-95"
                >
                  <i className="fa-solid fa-plus mr-2"></i> Nova Unidade
                </button>
              </div>

              <div className="overflow-x-auto border rounded-3xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b text-slate-400 font-black uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Nome da Escola</th>
                      <th className="px-6 py-4">Localização</th>
                      <th className="px-6 py-4">Tipo</th>
                      <th className="px-6 py-4 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {schools.map(school => (
                      <tr key={school.id} className="hover:bg-amber-50/30 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold">
                              {school.name.charAt(0)}
                            </div>
                            <span className="font-bold text-slate-800">{school.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-500">{school.location}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded-lg font-bold text-[9px] uppercase">
                            {school.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => openEditModal(school)}
                            className="p-2.5 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl transition-all border border-blue-50"
                          >
                            <i className="fa-solid fa-pen-to-square"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* School Management Modals */}
      {(isAddSchoolModalOpen || isEditSchoolModalOpen) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg ${isAddSchoolModalOpen ? 'bg-amber-600' : 'bg-blue-600'}`}>
                  <i className={`fa-solid ${isAddSchoolModalOpen ? 'fa-school-flag' : 'fa-pen-to-square'}`}></i>
                </div>
                <h3 className="text-xl font-black text-slate-800 tracking-tight">
                  {isAddSchoolModalOpen ? 'Nova Unidade' : 'Editar Unidade'}
                </h3>
              </div>
              <button 
                onClick={() => { setIsAddSchoolModalOpen(false); setIsEditSchoolModalOpen(false); }}
                className="w-10 h-10 rounded-xl bg-white border flex items-center justify-center text-slate-400 hover:text-slate-800"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            
            <form onSubmit={isAddSchoolModalOpen ? handleSaveNewSchool : handleSaveEditSchool} className="p-8 space-y-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nome da Escola</label>
                <input 
                  type="text" 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  value={schoolForm.name}
                  onChange={e => setSchoolForm({...schoolForm, name: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Localização</label>
                <input 
                  type="text" 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  value={schoolForm.location}
                  onChange={e => setSchoolForm({...schoolForm, location: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tipo de Unidade</label>
                <select 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  value={schoolForm.type}
                  onChange={e => setSchoolForm({...schoolForm, type: e.target.value})}
                >
                  <option value="Primária">Primária</option>
                  <option value="Secundária">Secundária</option>
                  <option value="Técnico-Profissional">Técnico-Profissional</option>
                  <option value="Complexo Escolar">Complexo Escolar</option>
                  <option value="Internacional">Internacional</option>
                  <option value="Sede Central">Sede Central</option>
                </select>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => { setIsAddSchoolModalOpen(false); setIsEditSchoolModalOpen(false); }}
                  className="flex-1 py-4 text-slate-400 text-xs font-black uppercase tracking-widest hover:bg-slate-50 rounded-2xl transition-all"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="flex-[2] py-4 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl hover:bg-slate-800 transition-all active:scale-95"
                >
                  {isAddSchoolModalOpen ? 'Registar Escola' : 'Guardar Alterações'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <i className="fa-solid fa-chart-line text-blue-600"></i>
              Estado da Academia - {currentSchool.name === 'EduSmart' ? (
                <a 
                  href={EDU_SMART_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline decoration-blue-400 underline-offset-4 flex items-center gap-2"
                >
                  {currentSchool.name}
                  <i className="fa-solid fa-up-right-from-square text-[10px]"></i>
                </a>
              ) : currentSchool.name}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
               <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Qualidade Acadêmica</span>
                    <span className="text-sm font-bold text-blue-600">Excelente</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                     <div className="bg-blue-600 h-full w-[85%] shadow-lg shadow-blue-500/50"></div>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-medium">Desempenho nesta unidade específica ({currentSchool.location}).</p>
               </div>
               <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Satisfação Docente</span>
                    <span className="text-sm font-bold text-emerald-600">94%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                     <div className="bg-emerald-500 h-full w-[94%] shadow-lg shadow-emerald-500/50"></div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
           <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-black text-slate-800 uppercase tracking-widest text-xs">Agenda da Direção</h4>
                <button 
                  onClick={() => setShowForm(!showForm)}
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all shadow-md ${showForm ? 'bg-rose-50 text-rose-600 rotate-45' : 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white hover:scale-105 active:scale-95'}`}
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>

              {showForm && (
                <form onSubmit={handleAddEvent} className="mb-6 p-5 bg-slate-50 rounded-[28px] border border-slate-100 space-y-4 animate-in fade-in zoom-in-95 duration-200">
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="time" 
                      className="text-xs p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                      value={newEvent.time}
                      onChange={e => setNewEvent({...newEvent, time: e.target.value})}
                      required
                    />
                    <select 
                      className="text-xs p-3 rounded-xl border border-slate-200 outline-none bg-white transition-all"
                      value={newEvent.type}
                      onChange={e => setNewEvent({...newEvent, type: e.target.value})}
                    >
                      <option value="Work">Trabalho</option>
                      <option value="Admin">Admin</option>
                      <option value="Social">Social</option>
                      <option value="Urgent">Urgente</option>
                    </select>
                  </div>
                  <input 
                    type="text" 
                    placeholder="Descrição..." 
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    value={newEvent.event}
                    onChange={e => setNewEvent({...newEvent, event: e.target.value})}
                    required
                  />
                  <button type="submit" className="w-full bg-blue-600 text-white text-xs font-black uppercase tracking-widest py-3 rounded-xl">Salvar</button>
                </form>
              )}

              <div className="space-y-4">
                 {agenda.map((task, i) => (
                   <div key={i} className="flex gap-4 items-center group">
                      <span className="text-xs font-black text-blue-600 w-12 shrink-0">{task.time}</span>
                      <div className="flex-1 p-4 bg-slate-50 rounded-[24px] border border-transparent group-hover:border-slate-200 transition-all relative">
                        <p className="text-xs font-bold text-slate-800">{task.event}</p>
                        <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mt-1">{task.type}</p>
                        <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1/2 rounded-r-full ${
                          task.type === 'Work' ? 'bg-blue-500' : 
                          task.type === 'Admin' ? 'bg-slate-500' : 
                          task.type === 'Social' ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}></div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DirectionView;
