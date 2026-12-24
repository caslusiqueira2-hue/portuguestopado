import React, { useState, useRef, useEffect, useCallback } from "react";
import { supabase } from "./integrations/supabase/client.ts";
import { Home, BookOpen, Timer, RotateCcw, FileText, PenTool, Search, ChevronDown, User, Flame, Trophy, Target, Award, Medal, Star, Brain, Eye, AlertTriangle, Info, HelpCircle, CheckCircle, XCircle, ChevronRight, ChevronLeft, Settings, Puzzle, Layers, Link2, PenLine, Volume2, Type, Shapes, BookMarked, ListChecks, Quote, Globe, Network, Zap, Lightbulb, ArrowRight, MapPin, Calendar, Clock, Ban, Shield, FileCheck, Clipboard, CreditCard, GraduationCap, ScrollText, Scale, Compass, MessageSquare, Hash, Minus, BarChart3, CircleDot, Play, Pause, RotateCw, Sparkles, Footprints, ShieldCheck, Crown, X, LogOut, Camera, Upload, Trash2, ImageIcon } from "lucide-react";
import userProfile from "./assets/user_profile.png";
import logoBrand from "./assets/logo_main.png";
import logoTopado from "./assets/logo_main.png";
import logoTopadoNew from "./assets/logo_main.png";
import iconTopado from "./assets/icon_topado.png";
import ModuleCard from "./components/LessonCoverCard.jsx";
import "./responsive.css";
import "./aura-theme.css";
import { ACCENT, ACCENT_DARK, RED, BG, CARD_BG, CARD_BG_HOVER, BORDER, BORDER_GLOW, CosmicBackground, AREA_ICONS, IconBadge, AreaIcon, INITIAL_CATALOG, getAllModulos, STREAK_MEDALS, XP_LEVELS, getLevelInfo, getNextLevelXp } from "./shared/auraCore.jsx";
import { GlobalNav, HomePage } from "./features/Dashboard.jsx";
import { LockedFeatureView } from "./features/LockedFeature.jsx";
import { Suspense } from "react";
const AuthPage = React.lazy(() => import("./AuthPage.jsx"));
const SalesPage = React.lazy(() => import("./SalesPage.jsx"));
const AdminPanel = React.lazy(() => import("./AdminPanel.jsx"));
const TreinoDiario = React.lazy(() => import("./TreinoDiario.jsx"));
const RotinaDiaria = React.lazy(() => import("./RotinaDiaria.jsx"));
const AlterarSenha = React.lazy(() => import("./AlterarSenha.jsx"));
const RankingPage = React.lazy(() => import("./features/Ranking.jsx").then(m => ({default:m.RankingPage})));
const ProfilePage = React.lazy(() => import("./features/Profile.jsx").then(m => ({default:m.ProfilePage})));
const SimuladoIAPage = React.lazy(() => import("./features/Simulado.jsx").then(m => ({default:m.SimuladoIAPage})));
const LessonPage = React.lazy(() => import("./features/LessonPage.jsx").then(m => ({default:m.LessonPage})));
const PomodoroTool = React.lazy(() => import("./features/Pomodoro.jsx").then(m => ({default:m.PomodoroTool})));
const FlashcardsTool = React.lazy(() => import("./features/Flashcards.jsx").then(m => ({default:m.FlashcardsTool})));
const CorretorTopadoPage = React.lazy(() => import("./features/Corretor.jsx").then(m => ({default:m.CorretorTopadoPage})));
const EditalMapeado = React.lazy(() => import("./features/Edital.jsx").then(m => ({default:m.EditalMapeado})));
function App() {
  // ── Auth State ──
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [userPlan, setUserPlan] = useState(null);
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [passwordRecovery,setPasswordRecovery]=useState(false);
  const [studyError,setStudyError]=useState("");
  const [loadedUid,setLoadedUid]=useState(null);
  const [legacyFocus,setLegacyFocus]=useState(0);

  useEffect(() => {
    const {data:{subscription}}=supabase.auth.onAuthStateChange((event,next)=>{
      setSession(next);
      if(event==="PASSWORD_RECOVERY")setPasswordRecovery(true);
      if(!next){setAuthLoading(false);setPasswordRecovery(false);}
    });
    supabase.auth.getSession().then(({data})=>{setSession(data.session);if(!data.session)setAuthLoading(false);});
    return ()=>subscription.unsubscribe();
  },[]);

  const uid=session?.user?.id;
  useEffect(()=>{
    let alive=true;
    setIsAdmin(false);setIsActive(false);setUserPlan(null);setMustChangePassword(false);
    setCatalog(freshCatalog());setUser({name:"Estudante",avatar:userProfile});setStreak({count:0,lastDate:null});
    setPage("home");setLessonCtx(null);setSearchQuery("");setStudyError("");
    setFocoIsRunning(false);setFocoPhase("setup");setFocoTimeLeft(25*60);setFocoCycles(0);
    focusId.current=null;setFocoTodaySessions(0);setFocoTotalMinutes(0);setFocoUnlockedBadges([]);setLegacyFocus(0);setLoadedUid(null);
    if(!uid){setAuthLoading(false);return ()=>{alive=false;};}
    setAuthLoading(true);
    (async()=>{
      try{
        const key="aura_pending_code:"+uid;const code=localStorage.getItem(key);
        if(code){const {data,error}=await supabase.rpc("redeem_access_code",{_code:code,_user_id:uid});if(!error){localStorage.removeItem(key);if(!data&&alive)setStudyError("O código de acesso informado não pôde ser ativado.");}}
      }catch{}
      const [roles,profile,progress,streakData,focus]=await Promise.all([
        supabase.from("user_roles").select("role").eq("user_id",uid),
        supabase.from("profiles").select("display_name,avatar_url,is_active,expires_at,plan,must_change_password").eq("user_id",uid).maybeSingle(),
        supabase.from("lesson_progress").select("modulo_slug,progresso").eq("user_id",uid),
        supabase.from("user_streaks").select("streak_count,last_date").eq("user_id",uid).maybeSingle(),
        supabase.rpc("aura_focus_stats")
      ]);
      if(!alive)return;
      const admin=roles.data?.some(r=>r.role==="admin")||false;
      setIsAdmin(admin);setIsActive(admin||Boolean(profile.data?.is_active&&(!profile.data.expires_at||new Date(profile.data.expires_at)>new Date())));
      setUserPlan(profile.data?.plan||null);setMustChangePassword(profile.data?.must_change_password||false);
      setUser({name:profile.data?.display_name||"Estudante",avatar:profile.data?.avatar_url||userProfile});
      if(progress.data){const map=new Map(progress.data.map(r=>[r.modulo_slug,r.progresso]));setCatalog(old=>({areas:old.areas.map(ar=>({...ar,modulos:ar.modulos.map(m=>({...m,progresso:map.get(m.slug)||0}))}))}));}
      if(streakData.data)setStreak(streakValue(streakData.data));
      if(focus.data)applyFocusStats(focus.data);
      if(roles.error||profile.error||progress.error)setStudyError("Não foi possível carregar todos os dados. Recarregue a página.");
      setLoadedUid(uid);setAuthLoading(false);
    })().catch(()=>{if(alive){setStudyError("Não foi possível carregar sua conta. Recarregue a página.");setLoadedUid(uid);setAuthLoading(false);}});
    return ()=>{alive=false;};
  },[uid]);

  // ── Catalog State (with DB sync) ──
  const freshCatalog=()=>({areas:INITIAL_CATALOG.areas.map(ar=>({...ar,modulos:ar.modulos.map(m=>({...m,temAula:true,bloqueado:false,progresso:0}))}))});
  const [catalog,setCatalog]=useState(freshCatalog);

  const [page, setPage] = useState("home");
  const [lessonCtx, setLessonCtx] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState({
    name: "Estudante",
    avatar: userProfile,
  });
  const [streak,setStreak]=useState({count:0,lastDate:null});

  /* ── Global Foco Timer (persists across pages) ── */
  const FOCUS_DURATION_GLOBAL = 25 * 60;
  const BREAK_DURATION_GLOBAL = 5 * 60;
  const LONG_BREAK_GLOBAL = 15 * 60;
  const [focoPhase, setFocoPhase] = useState("setup"); // setup | active | break | done
  const [focoTimeLeft, setFocoTimeLeft] = useState(FOCUS_DURATION_GLOBAL);
  const [focoIsRunning, setFocoIsRunning] = useState(false);
  const [focoCycles, setFocoCycles] = useState(0);
  const [focoSubject, setFocoSubject] = useState("Interpretação de Texto");
  const [focoTodaySessions,setFocoTodaySessions]=useState(0);
  const [focoTotalMinutes,setFocoTotalMinutes]=useState(0);
  const [focoUnlockedBadges,setFocoUnlockedBadges]=useState([]);
  const focusId=useRef(null);
  const focusBusy=useRef(false);
  const [focoAchievementToast, setFocoAchievementToast] = useState(null);
  const [focoShowToastClose, setFocoShowToastClose] = useState(false);
  const focoAlertAudioRef = useRef(null);

  function streakValue(data) {
    const day=dt=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"}).format(dt);
    const valid=data.last_date===day(new Date())||data.last_date===day(new Date(Date.now()-86400000));
    return {count:valid?data.streak_count:0,lastDate:valid?data.last_date:null};
  }
  const refreshStreak=useCallback(async()=>{
    if(!uid)return;
    const {data}=await supabase.from("user_streaks").select("streak_count,last_date").eq("user_id",uid).maybeSingle();
    if(data)setStreak(streakValue(data));
  },[uid]);
  function applyFocusStats(data){
    const total=Number(data.minutes)||0;
    try{const old=Number(localStorage.getItem("foco_total_mins")||0);setLegacyFocus(!data.legacy_imported&&old>0&&old<=1000000?Math.floor(old):0);}catch{}
    setFocoTotalMinutes(total);setFocoTodaySessions(Number(data.today)||0);
    setFocoUnlockedBadges([["pe_na_estrada",10],["mestre_pomodoro",25],["blindado",50],["elite_topado",100]].filter(([,n])=>total>=n).map(([id])=>id));
  }
  const refreshFocus=useCallback(async()=>{
    if(!uid)return;const {data}=await supabase.rpc("aura_focus_stats");if(data)applyFocusStats(data);
  },[uid]);
  useEffect(()=>{
    if(!uid)return;
    const onVisible=()=>{if(!document.hidden){refreshFocus();refreshStreak();}};
    document.addEventListener("visibilitychange",onVisible);
    return ()=>document.removeEventListener("visibilitychange",onVisible);
  },[uid,refreshFocus,refreshStreak]);
  const focoFmt=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  useEffect(()=>{
    if(!focoIsRunning)return;
    const id=setInterval(()=>setFocoTimeLeft(t=>Math.max(0,t-1)),1000);
    return ()=>clearInterval(id);
  },[focoIsRunning]);
  useEffect(()=>{
    if(!focoIsRunning||focoTimeLeft>0)return;
    setFocoIsRunning(false);
    if(focoPhase==="break"){setFocoPhase("setup");setFocoTimeLeft(FOCUS_DURATION_GLOBAL);return;}
    if(focoPhase!=="active")return;
    const id=focusId.current;focusId.current=null;setFocoPhase("done");setFocoCycles(v=>v+1);
    if(id)supabase.rpc("aura_complete_focus",{_id:id}).then(({data,error})=>{
      if(error||!data){setStudyError("A sessão de foco terminou, mas não foi possível confirmar o XP. Tente novamente em uma nova sessão.");return;}
      refreshFocus();refreshStreak();
    });
  },[focoTimeLeft,focoIsRunning,focoPhase,refreshFocus,refreshStreak]);
  const focoStartSession=async subj=>{
    if(focusBusy.current)return;focusBusy.current=true;setStudyError("");
    try {
      const {data,error}=await supabase.rpc("aura_start_focus");
      if(error||!data)throw error||new Error("Não foi possível iniciar");
      focusId.current=data;if(subj)setFocoSubject(subj);setFocoPhase("active");setFocoTimeLeft(FOCUS_DURATION_GLOBAL);setFocoIsRunning(true);
    }catch{setStudyError("Não foi possível iniciar a sessão de foco. Tente novamente.");}finally{focusBusy.current=false;}
  };
  const focoStartBreak=()=>{setFocoPhase("break");setFocoTimeLeft(focoCycles%4===0?LONG_BREAK_GLOBAL:BREAK_DURATION_GLOBAL);setFocoIsRunning(true);};
  const focoReset=()=>{const id=focusId.current;focusId.current=null;if(id)supabase.rpc("aura_cancel_focus",{_id:id});setFocoIsRunning(false);setFocoPhase("setup");setFocoTimeLeft(FOCUS_DURATION_GLOBAL);};
  const focoTogglePause=()=>setFocoIsRunning(v=>!v);

  const importFocusHistory=async()=>{if(!legacyFocus||!confirm("Confirma que os minutos de foco deste navegador pertencem à sua conta? Nenhum XP extra será concedido."))return;const {error}=await supabase.rpc("aura_import_focus",{_minutes:legacyFocus});if(error)setStudyError("Não foi possível importar os minutos de foco.");else{setLegacyFocus(0);refreshFocus();}};
  const focoGlobalState = {
    legacyFocus,importFocusHistory,
    phase: focoPhase, setPhase: setFocoPhase,
    timeLeft: focoTimeLeft, setTimeLeft: setFocoTimeLeft,
    isRunning: focoIsRunning, setIsRunning: setFocoIsRunning,
    cycles: focoCycles, setCycles: setFocoCycles,
    subject: focoSubject, setSubject: setFocoSubject,
    todaySessions: focoTodaySessions, setTodaySessions: setFocoTodaySessions,
    totalMinutes: focoTotalMinutes, setTotalMinutes: setFocoTotalMinutes,
    unlockedBadges: focoUnlockedBadges, setUnlockedBadges: setFocoUnlockedBadges,
    achievementToast: focoAchievementToast, setAchievementToast: setFocoAchievementToast,
    showToastClose: focoShowToastClose, setShowToastClose: setFocoShowToastClose,
    startSession: focoStartSession, startBreak: focoStartBreak, reset: focoReset, togglePause: focoTogglePause,
    fmt: focoFmt,
  };

  const updateProgress=useCallback(async(moduloSlug,value)=>{
    if(!uid)return false;
    const {data,error}=await supabase.rpc("aura_record_lesson",{_slug:moduloSlug,_progress:value});
    if(error){setStudyError("Não foi possível salvar seu progresso. Tente novamente.");return false;}
    setCatalog(prev=>({areas:prev.areas.map(ar=>({...ar,modulos:ar.modulos.map(m=>m.slug===moduloSlug?{...m,progresso:Math.max(m.progresso||0,Number(data)||0)}:m)}))}));
    refreshStreak();return true;
  },[uid,refreshStreak]);

  const handleLogout = async () => {
    focoReset();
    await supabase.auth.signOut();
    setUserPlan(null);setMustChangePassword(false);setPasswordRecovery(false);
    setSession(null);
    setIsAdmin(false);
    setIsActive(false);
    setUser({ name: "Estudante", avatar: userProfile });
  };

  const onHome = () => { setSearchQuery(""); setPage("home"); window.scrollTo(0, 0); };
  const openLesson = (ctx) => { setSearchQuery(""); setLessonCtx(ctx); setPage("aula"); window.scrollTo(0, 0); };
  const onProfile = () => { setPage("profile"); window.scrollTo(0, 0); };
  const onCorretorTopado = () => { setPage("corretor"); window.scrollTo(0, 0); };
  const onEdital = () => { setPage("edital"); window.scrollTo(0, 0); };
  const onTreino = () => { setPage("treino"); window.scrollTo(0, 0); };
  const onAdmin = () => { setPage("admin"); window.scrollTo(0, 0); };
  const onRanking = () => { setPage("ranking"); window.scrollTo(0, 0); };
  const onSimulado = () => { setPage("simulado"); window.scrollTo(0, 0); };
  const onRotina = () => { setPage("rotina"); window.scrollTo(0, 0); };

  if (authLoading || (uid && loadedUid!==uid)) {
    return (
      <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#555", fontSize: 14, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Carregando...</div>
      </div>
    );
  }

  if (!session) {
    if (showAuth) {
      return (
        <AuthPage 
          onAuthSuccess={() => setShowAuth(false)} 
          onBack={() => setShowAuth(false)} 
        />
      );
    }
    return <SalesPage onLoginClick={() => setShowAuth(true)} session={session} userPlan={userPlan} isActive={isActive} />;
  }

  if(passwordRecovery && session) return <AlterarSenha session={session} onPasswordChanged={()=>{setPasswordRecovery(false);setMustChangePassword(false);}} />;

  // User is logged in but not active and not admin → show sales page with payment option
  if (!isActive && !isAdmin) {
    return (
      <SalesPage 
        session={session} 
        userPlan={userPlan}
        isActive={isActive} 
        onAccessDashboard={() => {
          // If they somehow get here but are active, refresh status
          window.location.reload();
        }}
      />
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: ${BG}; color: #111827; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #FAF8F3; }
        ::-webkit-scrollbar-thumb { background: #111827; border-radius: 99px; }
        @keyframes slideIn { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translate(-50%, -48%); } to { opacity: 1; transform: translate(-50%, -50%); } }
        @keyframes hexPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes toastSlide { from { opacity: 0; transform: translateY(20px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }

        /* Sidebar responsive */
        .app-sidebar { display: flex; }
        .app-sidebar-mobile { display: none !important; }
        .sidebar-mobile-header { display: none !important; }
        .main-content-area { margin-left: 56px; transition: margin-left 0.25s cubic-bezier(0.16, 1, 0.3, 1); }

        @media (max-width: 900px) {
          .app-sidebar { display: none !important; }
          .app-sidebar-mobile { display: flex !important; }
          .sidebar-mobile-header { display: flex !important; }
          .main-content-area { margin-left: 0 !important; }
        }
      `}</style>

      <div style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif", background: BG, minHeight: "100vh", color: "#111827", position: "relative" }}>
        {(page === "home" || page === "treino" || page === "pomodoro" || page === "profile" || page === "edital" || page === "admin" || page === "ranking" || page === "simulado" || page === "rotina") && <CosmicBackground />}
        {studyError && <div role="alert" style={{position:"fixed",bottom:16,left:"50%",transform:"translateX(-50%)",zIndex:10001,maxWidth:"90vw",background:"#FFF",border:"2px solid #111827",padding:"12px 16px",borderRadius:12,boxShadow:"3px 3px 0 #111827",display:"flex",gap:12,alignItems:"center"}}>{studyError}<button type="button" onClick={()=>setStudyError("")} aria-label="Fechar aviso">×</button></div>}
        <GlobalNav
          page={page}
          onHome={onHome}
          onPomodoro={() => { setPage("pomodoro"); window.scrollTo(0, 0); }}
          onFlashcards={() => { setPage("flashcards"); window.scrollTo(0, 0); }}
          onCorretorTopado={onCorretorTopado}
          onEdital={onEdital}
          onTreino={onTreino}
          onProfile={onProfile}
          onAdmin={isAdmin ? onAdmin : undefined}
          onRanking={onRanking}
          onSimulado={onSimulado}
          onRotina={onRotina}
          areaTitle={page === "aula" ? lessonCtx?.area?.title : null}
          moduloTitle={page === "aula" ? lessonCtx?.modulo?.title : null}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
          streak={streak}
          userAvatar={user.avatar}
          onLogout={handleLogout}
          isAdmin={isAdmin}
          userPlan={userPlan}
        />

        <div className="main-content-area" data-aura-view={page} style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          {mustChangePassword ? (
            <AlterarSenha session={session} onPasswordChanged={() => setMustChangePassword(false)} />
          ) : (
            <>
              {/* Top tab bar — Aulas, Treino, Corretor */}
              <div className="top-tab-bar nav-top-bar" style={{
                position: "sticky", top: 0, zIndex: 190,
                display: "flex", alignItems: "center", gap: 8,
                padding: "0 16px",
                height: 52,
                background: "#FFFFFF",
                borderBottom: "2.5px solid #111827",
                boxShadow: "0 2px 0 #111827",
              }}>
                <img src={logoTopadoNew} alt="Plataforma AURA" onClick={onHome} style={{ height: 36, objectFit: "contain", marginLeft: 4, marginRight: 16, cursor: "pointer" }} />
                <div style={{ display: "flex", alignItems: "center", flex: 1, justifyContent: "center", gap: 6 }}>
                {[
                  { label: "Aulas", icon: BookOpen, key: "aula", onClick: () => { onHome(); setTimeout(() => document.getElementById("trilhas")?.scrollIntoView({ behavior: "smooth" }), 100); } },
                  { label: "Trilha da Aprovação", icon: Target, key: "treino", isLocked: userPlan === 'basico' && !isAdmin },
                  { label: "Simulado IA", icon: Brain, key: "simulado", isLocked: userPlan === 'basico' && !isAdmin },
                  { label: "Corretor AURA IA", icon: PenTool, key: "corretor", isLocked: userPlan === 'basico' && !isAdmin },
                  { label: "Rotina IA", icon: Calendar, key: "rotina", isLocked: userPlan === 'basico' && !isAdmin },
                ].map(item => {
                  const active = page === item.key || (item.key === "aula" && page === "home");
                  const onClick = item.onClick || (() => { setPage(item.key); window.scrollTo(0, 0); });
                  
                  return (
                    <button type="button" key={item.key} aria-current={active ? "page" : undefined} aria-label={item.isLocked ? `${item.label} — Plano Completo` : item.label} onClick={onClick} style={{
                      display: "flex", alignItems: "center", gap: 7,
                      padding: "6px 14px", height: 38,
                      borderRadius: 10,
                      background: active ? "#00E599" : "transparent",
                      border: active ? "2px solid #111827" : "2px solid transparent",
                      boxShadow: active ? "2px 2px 0px #111827" : "none",
                      cursor: "pointer",
                      fontFamily: "inherit", fontSize: 13, fontWeight: active ? 900 : 700,
                      color: "#111827",
                      transition: "all 0.15s ease",
                      position: "relative"
                    }}>
                      <item.icon size={16} strokeWidth={active ? 2.5 : 2} color="#111827" />
                      {item.label}
                      {item.isLocked && (
                        <div style={{ position: "absolute", top: 2, right: 2, width: 14, height: 14, borderRadius: "50%", background: "#FEF08A", border: "1.5px solid #111827", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <ShieldCheck size={9} color="#111827" strokeWidth={2.5} />
                        </div>
                      )}
                    </button>
                  );
                })}
                </div>
              </div>
              <Suspense fallback={<div role="status" style={{padding:40,textAlign:"center"}}>Carregando...</div>}>
              {page === "home" && <HomePage onOpenLesson={openLesson} searchQuery={searchQuery} onSearch={setSearchQuery} catalog={catalog} streak={streak} session={session} onRanking={onRanking} onTreino={onTreino} onSimulado={onSimulado} userPlan={userPlan} isAdmin={isAdmin} onUpgrade={() => setPage("plans")} />}
              {page === "aula" && lessonCtx && (
                <LessonPage
                  key={lessonCtx.modulo.slug}
                  modulo={catalog.areas.flatMap(a => a.modulos).find(m => m.slug === lessonCtx.modulo.slug)}
                  area={lessonCtx.area}
                  onHome={onHome}
                  onUpdateProgress={updateProgress}
                  catalog={catalog}
                  onOpenLesson={openLesson}
                />
              )}
              {page === "pomodoro" && <PomodoroTool session={session} focoState={focoGlobalState} />}
              {page === "flashcards" && <FlashcardsTool key={uid} catalog={catalog} session={session} />}
              {page === "corretor" && (userPlan === 'completo' || isAdmin ? <CorretorTopadoPage /> : <LockedFeatureView featureName="IA Corretora" onUpgrade={() => { setPage("plans"); window.scrollTo(0, 0); }} />)}
              {page === "profile" && <ProfilePage user={user} onUpdateUser={setUser} onHome={onHome} onUpgrade={() => setPage("plans")} session={session} userPlan={userPlan} />}
              {page === "edital" && <EditalMapeado onHome={onHome} catalog={catalog} />}
              {page === "plans" && <SalesPage session={session} userPlan={userPlan} isActive={isActive} onAccessDashboard={() => setPage("home")} />}
              {page === "treino" && (userPlan === 'completo' || isAdmin ? <TreinoDiario catalog={catalog} onHome={onHome} streak={streak} onUpdateStreak={refreshStreak} session={session} /> : <LockedFeatureView featureName="Banco de Questões" onUpgrade={() => { setPage("plans"); window.scrollTo(0, 0); }} />)}
              {page === "admin" && isAdmin && <AdminPanel session={session} onHome={onHome} />}
              {page === "ranking" && <RankingPage session={session} onHome={onHome} />}
              {page === "simulado" && (userPlan === 'completo' || isAdmin ? <SimuladoIAPage session={session} onOpenLesson={openLesson} catalog={catalog} onCompleted={refreshStreak} /> : <LockedFeatureView featureName="Simulados" onUpgrade={() => { setPage("plans"); window.scrollTo(0, 0); }} />)}
              {page === "rotina" && (userPlan === 'completo' || isAdmin ? <RotinaDiaria session={session} /> : <LockedFeatureView featureName="Rotina IA" onUpgrade={() => { setPage("plans"); window.scrollTo(0, 0); }} />)}
              </Suspense>
            </>
          )}
        </div>

        {/* Floating Mini Timer — visible on all pages when foco is active/break */}
        {page !== "pomodoro" && (focoPhase === "active" || focoPhase === "break") && (
          <div
            onClick={() => setPage("pomodoro")}
            style={{
              position: "fixed", bottom: 24, right: 24, zIndex: 9990,
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 16px 10px 12px",
              background: "#FFFFFF", backdropFilter: "none",
              border: `1px solid ${focoPhase === "active" ? "rgba(16,185,129,0.3)" : "rgba(192,57,43,0.3)"}`,
              borderRadius: 12, cursor: "pointer",
              boxShadow: `4px 4px 0 #111827`,
              transition: "all 0.2s ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = `0 0 30px ${focoPhase === "active" ? "rgba(16,185,129,0.3)" : "rgba(192,57,43,0.3)"}, 0 12px 40px rgba(0,0,0,0.5)`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = `0 0 20px ${focoPhase === "active" ? "rgba(16,185,129,0.15)" : "rgba(192,57,43,0.15)"}, 0 8px 32px rgba(0,0,0,0.4)`; }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: focoPhase === "active" ? "rgba(16,185,129,0.12)" : "rgba(192,57,43,0.12)",
              display: "flex", alignItems: "center", justifyContent: "center",
              animation: focoIsRunning ? "hexPulse 2s ease-in-out infinite" : "none",
            }}>
              <Timer size={16} color={focoPhase === "active" ? ACCENT : RED} />
            </div>
            <div>
              <p style={{ fontSize: 9, fontWeight: 700, color: "#555", letterSpacing: "0.08em", textTransform: "uppercase", margin: 0, lineHeight: 1 }}>
                {focoPhase === "active" ? "FOCO ATIVO" : "INTERVALO"}
              </p>
              <p style={{
                fontSize: 20, fontWeight: 900, margin: 0, lineHeight: 1.2,
                color: focoPhase === "active" ? ACCENT_DARK : RED,
                fontVariantNumeric: "tabular-nums",
              }}>
                {focoFmt(focoTimeLeft)}
              </p>
            </div>
            {focoIsRunning && (
              <div style={{
                width: 6, height: 6, borderRadius: "50%",
                background: focoPhase === "active" ? ACCENT : RED,
                animation: "hexPulse 1.5s ease-in-out infinite",
                marginLeft: 4,
              }} />
            )}
          </div>
        )}

        {/* Floating alert when session is done and user is on another page */}
        {page !== "pomodoro" && focoPhase === "done" && (
          <div
            onClick={() => setPage("pomodoro")}
            style={{
              position: "fixed", bottom: 24, right: 24, zIndex: 9990,
              display: "flex", alignItems: "center", gap: 12,
              padding: "14px 20px",
              background: "#FFFFFF", backdropFilter: "none",
              border: "1.5px solid #111827",
              borderRadius: 14, cursor: "pointer",
              boxShadow: "4px 4px 0 #111827",
              animation: "toastSlide 0.5s ease-out",
            }}
          >
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: "rgba(16,185,129,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <CheckCircle size={18} color={ACCENT_DARK} />
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 800, color: ACCENT_DARK, margin: 0 }}>Sessão Concluída!</p>
              <p style={{ fontSize: 11, color: "#666", margin: 0 }}>Clique para ver seus resultados</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}


export default function AppShell(){return <Suspense fallback={<div role="status" style={{minHeight:"100vh",display:"grid",placeItems:"center",background:BG,color:"#111827"}}>Carregando AURA...</div>}><App /></Suspense>;}
