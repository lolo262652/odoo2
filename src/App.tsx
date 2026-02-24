import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  Users, 
  Box, 
  Calculator, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Zap,
  Download,
  CheckCircle2,
  Menu,
  X,
  Star,
  Building2,
  TrendingUp,
  FileText,
  BookOpen,
  PenTool,
  Wrench,
  Repeat,
  Key,
  Store,
  MessageCircle,
  Files,
  CheckSquare,
  Calendar,
  LifeBuoy,
  Globe,
  Heart,
  Mail,
  CreditCard,
  Package,
  Factory,
  LayoutDashboard,
  Settings,
  GraduationCap,
  Wrench as Tool,
  Headset
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
              <Box className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900">OdooIntegration.com</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#solutions" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Solutions</a>
            <a href="#expertise" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Notre Expertise</a>
            <a href="#temoignages" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Cas Clients</a>
            <a href="#estimation" className="bg-orange-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-orange-700 transition-colors shadow-sm shadow-orange-200">
              Audit de flux gratuit
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#solutions" className="block px-3 py-2 text-slate-600 font-medium">Solutions</a>
            <a href="#expertise" className="block px-3 py-2 text-slate-600 font-medium">Notre Expertise</a>
            <a href="#temoignages" className="block px-3 py-2 text-slate-600 font-medium">Cas Clients</a>
            <a href="#estimation" className="w-full text-left px-3 py-2 text-orange-600 font-medium block">
              Audit de flux gratuit
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-50 via-white to-white"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-sm font-semibold mb-6 border border-orange-100">
            <span className="flex h-2 w-2 rounded-full bg-orange-600"></span>
            Partenaire Intégrateur Odoo
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
            Centralisez toute votre gestion d'entreprise sur une <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">interface unique et évolutive.</span>
          </h1>
          
          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Expertise Odoo sur-mesure : de l'analyse de vos besoins au déploiement de vos modules critiques. Ne subissez plus vos outils, maîtrisez-les.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#estimation" className="w-full sm:w-auto px-8 py-4 bg-orange-600 text-white rounded-full font-semibold text-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-200 flex items-center justify-center gap-2 group">
              Demander une démo gratuite
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#estimation" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-semibold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2">
              Évaluer mon projet
            </a>
          </div>
          
          <div className="mt-12 flex items-center justify-center gap-6 text-sm text-slate-500 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              Implémentation Agile
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              Sans engagement
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              Support réactif
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ComplianceAlert = () => {
  return (
    <section className="bg-slate-900 py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-orange-600/20 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 bg-slate-800/50 border border-slate-700/50 p-8 md:p-10 rounded-3xl backdrop-blur-sm shadow-2xl">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-400 text-sm font-bold mb-6 border border-orange-500/20 uppercase tracking-wider">
              <ShieldCheck className="w-5 h-5" />
              Obligation Légale Française
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Facturation Électronique 2026 & Norme NF525 : <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Odoo est déjà prêt.</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Ne prenez aucun risque avec la législation. Dès <strong className="text-white">septembre 2026</strong>, la facturation électronique sera obligatoire pour toutes les entreprises. Avec OdooIntegration.com, déployez un système nativement conforme à la réforme et certifié <strong className="text-white">NF525</strong> pour vos encaissements.
            </p>
          </div>
          
          <div className="flex-shrink-0 flex flex-col gap-4 w-full lg:w-auto">
            <div className="bg-slate-800/80 border border-slate-600 p-5 rounded-2xl flex items-center gap-5 shadow-lg">
              <div className="w-14 h-14 bg-orange-500/20 rounded-xl flex items-center justify-center shrink-0">
                <FileText className="w-7 h-7 text-orange-400" />
              </div>
              <div>
                <div className="text-white font-bold text-lg">Facturation Électronique</div>
                <div className="text-slate-400">Conforme PDP / PPF 2026</div>
              </div>
              <CheckCircle2 className="w-6 h-6 text-emerald-500 ml-auto" />
            </div>
            
            <div className="bg-slate-800/80 border border-slate-600 p-5 rounded-2xl flex items-center gap-5 shadow-lg">
              <div className="w-14 h-14 bg-orange-500/20 rounded-xl flex items-center justify-center shrink-0">
                <Store className="w-7 h-7 text-orange-400" />
              </div>
              <div>
                <div className="text-white font-bold text-lg">Certification NF525</div>
                <div className="text-slate-400">Point de vente sécurisé</div>
              </div>
              <CheckCircle2 className="w-6 h-6 text-emerald-500 ml-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PainPoints = () => {
  const points = [
    {
      pain: "Données éparpillées sur plusieurs fichiers Excel",
      solution: "Une source unique de vérité, mise à jour en temps réel.",
      icon: <FileText className="w-6 h-6 text-rose-500" />,
      solutionIcon: <CheckCircle2 className="w-6 h-6 text-emerald-500" />
    },
    {
      pain: "Processus manuels chronophages et sources d'erreurs",
      solution: "Automatisation intelligente des tâches répétitives.",
      icon: <Clock className="w-6 h-6 text-rose-500" />,
      solutionIcon: <Zap className="w-6 h-6 text-emerald-500" />
    },
    {
      pain: "Logiciels qui ne communiquent pas entre eux",
      solution: "Un écosystème 100% intégré et natif avec Odoo.",
      icon: <Box className="w-6 h-6 text-rose-500" />,
      solutionIcon: <Building2 className="w-6 h-6 text-emerald-500" />
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Pourquoi changer de système aujourd'hui ?</h2>
          <p className="text-lg text-slate-600">Vos outils actuels freinent votre croissance. Découvrez comment nous transformons vos contraintes en avantages compétitifs.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-rose-500 group-hover:from-emerald-400 group-hover:to-emerald-500 transition-colors duration-500"></div>
              
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-rose-50 rounded-lg">
                    {point.icon}
                  </div>
                  <h3 className="font-semibold text-slate-900">Aujourd'hui</h3>
                </div>
                <p className="text-slate-600">{point.pain}</p>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-emerald-50 rounded-lg">
                    {point.solutionIcon}
                  </div>
                  <h3 className="font-semibold text-slate-900">La solution Odoo</h3>
                </div>
                <p className="text-slate-600">{point.solution}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Expertise = () => {
  const steps = [
    {
      title: "Installation Technique",
      description: "Déploiement sécurisé de l'infrastructure Odoo sur vos serveurs ou dans le cloud, garantissant performance et disponibilité.",
      icon: <Box className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-50"
    },
    {
      title: "Paramétrage Métier",
      description: "Configuration précise de l'outil selon vos règles de gestion pour qu'Odoo s'adapte à votre entreprise, et non l'inverse.",
      icon: <Settings className="w-6 h-6 text-blue-600" />,
      bg: "bg-blue-50"
    },
    {
      title: "Personnalisation",
      description: "Développement de modules sur-mesure pour répondre aux processus spécifiques qui font votre avantage concurrentiel.",
      icon: <Tool className="w-6 h-6 text-indigo-600" />,
      bg: "bg-indigo-50"
    },
    {
      title: "Formation Utilisateurs",
      description: "Accompagnement de vos équipes pour une prise en main concrète et rapide, assurant l'adoption du nouvel outil.",
      icon: <GraduationCap className="w-6 h-6 text-emerald-600" />,
      bg: "bg-emerald-50"
    },
    {
      title: "Suivi & Maintenance",
      description: "Assistance continue après le déploiement. Nous restons à vos côtés pour faire évoluer votre ERP avec votre croissance.",
      icon: <Headset className="w-6 h-6 text-rose-600" />,
      bg: "bg-rose-50"
    }
  ];

  return (
    <section id="expertise" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Notre méthodologie d'intervention</h2>
          <p className="text-lg text-slate-600">Un accompagnement de bout en bout, de la réflexion stratégique jusqu'au support quotidien de vos équipes.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-xl hover:shadow-slate-200/50 transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-xl ${step.bg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                  {step.icon}
                </div>
                <div className="text-4xl font-extrabold text-slate-100 group-hover:text-orange-50 transition-colors">
                  0{index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Modules = () => {
  const allModules = [
    { name: "Comptabilité", icon: <Calculator className="w-6 h-6 text-orange-600" />, bg: "bg-orange-50" },
    { name: "Connaissance", icon: <BookOpen className="w-6 h-6 text-blue-600" />, bg: "bg-blue-50" },
    { name: "Signature", icon: <PenTool className="w-6 h-6 text-indigo-600" />, bg: "bg-indigo-50" },
    { name: "CRM", icon: <Users className="w-6 h-6 text-rose-600" />, bg: "bg-rose-50" },
    { name: "Studio", icon: <Wrench className="w-6 h-6 text-slate-600" />, bg: "bg-slate-50" },
    { name: "Abonnements", icon: <Repeat className="w-6 h-6 text-emerald-600" />, bg: "bg-emerald-50" },
    { name: "Location", icon: <Key className="w-6 h-6 text-amber-600" />, bg: "bg-amber-50" },
    { name: "Point de vente", icon: <Store className="w-6 h-6 text-fuchsia-600" />, bg: "bg-fuchsia-50" },
    { name: "Discuter", icon: <MessageCircle className="w-6 h-6 text-sky-600" />, bg: "bg-sky-50" },
    { name: "Documents", icon: <Files className="w-6 h-6 text-violet-600" />, bg: "bg-violet-50" },
    { name: "Projet", icon: <CheckSquare className="w-6 h-6 text-teal-600" />, bg: "bg-teal-50" },
    { name: "Feuilles de temps", icon: <Clock className="w-6 h-6 text-cyan-600" />, bg: "bg-cyan-50" },
    { name: "Interventions", icon: <Zap className="w-6 h-6 text-yellow-600" />, bg: "bg-yellow-50" },
    { name: "Planification", icon: <Calendar className="w-6 h-6 text-pink-600" />, bg: "bg-pink-50" },
    { name: "Assistance", icon: <LifeBuoy className="w-6 h-6 text-red-600" />, bg: "bg-red-50" },
    { name: "Site web", icon: <Globe className="w-6 h-6 text-blue-600" />, bg: "bg-blue-50" },
    { name: "Marketing social", icon: <Heart className="w-6 h-6 text-rose-600" />, bg: "bg-rose-50" },
    { name: "Email Marketing", icon: <Mail className="w-6 h-6 text-indigo-600" />, bg: "bg-indigo-50" },
    { name: "Achats", icon: <CreditCard className="w-6 h-6 text-emerald-600" />, bg: "bg-emerald-50" },
    { name: "Inventaire", icon: <Package className="w-6 h-6 text-orange-600" />, bg: "bg-orange-50" },
    { name: "Fabrication", icon: <Factory className="w-6 h-6 text-slate-600" />, bg: "bg-slate-50" },
    { name: "Ventes", icon: <TrendingUp className="w-6 h-6 text-green-600" />, bg: "bg-green-50" },
    { name: "Ressources Humaines", icon: <Users className="w-6 h-6 text-purple-600" />, bg: "bg-purple-50" },
    { name: "Tableau de bord", icon: <LayoutDashboard className="w-6 h-6 text-indigo-600" />, bg: "bg-indigo-50" },
  ];

  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">La gamme complète Odoo</h2>
            <p className="text-lg text-slate-600">Découvrez l'ensemble des applications natives que nous pouvons intégrer et personnaliser pour répondre exactement à vos besoins métiers.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {allModules.map((mod, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.02 }}
              className="p-4 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all border border-transparent hover:border-slate-100 group cursor-pointer flex flex-col items-center text-center"
            >
              <div className={`w-12 h-12 rounded-xl ${mod.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                {mod.icon}
              </div>
              <h3 className="text-sm font-semibold text-slate-900">{mod.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section id="temoignages" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-300 text-sm font-semibold mb-6 border border-orange-500/20">
            <ShieldCheck className="w-4 h-4" />
            Intégrateur Odoo
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ils ont transformé leur gestion avec nous</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">Des résultats concrets, mesurables et rapides pour nos clients.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm"
          >
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-xl font-medium leading-relaxed mb-8">"L'implémentation a été d'une fluidité remarquable. Nous avons constaté un <span className="text-emerald-400 font-semibold">gain de temps de 20% sur notre facturation</span> dès le premier mois d'utilisation."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-lg">
                M
              </div>
              <div>
                <div className="font-semibold">Marc Dubois</div>
                <div className="text-slate-400 text-sm">Directeur Financier, TechIndustrie</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm"
          >
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-xl font-medium leading-relaxed mb-8">"Enfin un intégrateur qui comprend nos enjeux métiers avant de parler technique. La gestion de nos stocks est devenue un véritable atout compétitif."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-lg">
                S
              </div>
              <div>
                <div className="font-semibold">Sophie Martin</div>
                <div className="text-slate-400 text-sm">Supply Chain Manager, LogisPro</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Logos placeholder */}
        <div className="mt-20 pt-10 border-t border-slate-800">
          <p className="text-center text-sm font-medium text-slate-500 mb-8 uppercase tracking-wider">Ils nous font confiance</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale">
            {/* Replace with actual logos */}
            <div className="text-2xl font-bold font-serif">COMPANY</div>
            <div className="text-2xl font-bold font-sans">BRAND</div>
            <div className="text-2xl font-bold font-mono">LOGISTICS</div>
            <div className="text-2xl font-bold italic">TechCorp</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Une tarification transparente et sans surprise</h2>
          <p className="text-lg text-slate-600">Pas de forfaits opaques ni de coûts cachés. Vous ne payez que pour le temps réellement passé sur votre projet.</p>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
          <div className="p-8 md:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-600 mb-6">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Tarification Horaire Unique</h3>
            <p className="text-slate-500 mb-8">Simple, flexible et adaptée à vos besoins réels.</p>
            
            <div className="flex items-baseline justify-center gap-2 mb-8">
              <span className="text-5xl font-extrabold text-slate-900">Sur devis</span>
              <span className="text-lg text-slate-500 font-medium">/ heure</span>
            </div>

            <ul className="space-y-4 text-left max-w-md mx-auto mb-10">
              <li className="flex items-center gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Audit et analyse de vos processus</span>
              </li>
              <li className="flex items-center gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Configuration et développement sur-mesure</span>
              </li>
              <li className="flex items-center gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Formation de vos équipes</span>
              </li>
              <li className="flex items-center gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Support et maintenance évolutive</span>
              </li>
            </ul>

            <a href="#estimation" className="w-full py-4 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
              Estimer mon projet
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <div className="bg-slate-50 p-6 text-center border-t border-slate-100">
            <p className="text-sm text-slate-500">
              Chaque intervention est détaillée dans un rapport de temps précis. Vous gardez le contrôle total de votre budget.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const LeadMagnet = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-orange-50 -skew-x-12 translate-x-20 -z-10 hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-orange-600 rounded-3xl p-8 md:p-12 lg:p-16 text-white shadow-2xl shadow-orange-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-sm font-semibold mb-6 backdrop-blur-sm">
                <Download className="w-4 h-4" />
                Ressource Gratuite
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Les 5 erreurs fatales lors de l'implémentation d'un ERP</h2>
              <p className="text-orange-100 text-lg mb-8">
                Ne laissez pas votre projet de transformation digitale devenir un cauchemar. Téléchargez notre guide exclusif basé sur plus de 50 déploiements réussis.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-orange-50">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 shrink-0" />
                  Comment éviter les dépassements de budget
                </li>
                <li className="flex items-center gap-3 text-orange-50">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 shrink-0" />
                  La méthode pour faire adhérer vos équipes
                </li>
                <li className="flex items-center gap-3 text-orange-50">
                  <CheckCircle2 className="w-5 h-5 text-orange-300 shrink-0" />
                  Les pièges de la migration de données
                </li>
              </ul>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-slate-900 shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Recevoir le guide PDF</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Prénom & Nom</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all" placeholder="Jean Dupont" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email professionnel</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all" placeholder="jean@entreprise.com" />
                </div>
                <button type="button" className="w-full py-4 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Télécharger maintenant
                </button>
                <p className="text-xs text-slate-500 text-center mt-4">
                  Vos données sont en sécurité. Pas de spam, promis.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectEstimation = () => {
  return (
    <section id="estimation" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-600/10 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Estimez votre projet Odoo</h2>
          <p className="text-lg text-slate-400">
            Parlez-nous de vos besoins. Notre équipe d'experts analysera votre demande et vous recontactera sous 24h avec une première approche personnalisée.
          </p>
        </div>

        <div className="bg-slate-800/50 p-8 md:p-12 rounded-3xl border border-slate-700 backdrop-blur-sm shadow-2xl">
          <form className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Prénom & Nom *</label>
                <input type="text" required className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-slate-500" placeholder="Jean Dupont" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email professionnel *</label>
                <input type="email" required className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-slate-500" placeholder="jean@entreprise.com" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Nom de l'entreprise *</label>
                <input type="text" required className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-slate-500" placeholder="TechCorp SAS" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Téléphone</label>
                <input type="tel" className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-slate-500" placeholder="+33 6 12 34 56 78" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Taille de l'entreprise</label>
              <select className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white appearance-none">
                <option value="">Sélectionnez une taille</option>
                <option value="1-10">1 à 10 employés</option>
                <option value="11-50">11 à 50 employés</option>
                <option value="51-200">51 à 200 employés</option>
                <option value="201+">Plus de 200 employés</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Quels sont vos principaux besoins ? *</label>
              <textarea required rows={4} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-slate-500 resize-none" placeholder="Ex: Nous souhaitons centraliser nos ventes, gérer notre stock sur 3 entrepôts et préparer la facturation électronique 2026..."></textarea>
            </div>

            <button type="button" className="w-full py-4 bg-orange-600 text-white rounded-xl font-bold text-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20">
              Envoyer ma demande
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-center text-sm text-slate-500 mt-4">
              Vos informations sont confidentielles et ne seront jamais partagées.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 py-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                <Box className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-900">OdooIntegration.com</span>
            </div>
            <p className="text-slate-500 max-w-sm">
              Votre partenaire de confiance pour l'intégration et l'optimisation de votre écosystème Odoo.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Solutions</h4>
            <ul className="space-y-2 text-slate-500">
              <li><a href="#" className="hover:text-orange-600">Ventes & CRM</a></li>
              <li><a href="#" className="hover:text-orange-600">Finance</a></li>
              <li><a href="#" className="hover:text-orange-600">Logistique</a></li>
              <li><a href="#" className="hover:text-orange-600">Ressources Humaines</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Contact</h4>
            <ul className="space-y-2 text-slate-500">
              <li>contact@odoointegration.com</li>
              <li>+33 1 23 45 67 89</li>
              <li>Paris, France</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} OdooIntegration.com. Tous droits réservés.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-900">Mentions légales</a>
            <a href="#" className="hover:text-slate-900">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      <main>
        <Hero />
        <ComplianceAlert />
        <PainPoints />
        <Expertise />
        <Modules />
        <SocialProof />
        <Pricing />
        <ProjectEstimation />
        <LeadMagnet />
      </main>
      <Footer />
    </div>
  );
}
