import React, { createContext, useContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';
import { toast } from "sonner";
import { projectId, publicAnonKey } from "@/utils/supabase/info";

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-1a93d248`;


export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Session {
  user: User;
  token?: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  valuation: number;
  qualityScore: number;
  image: string;
  coverImage?: string;
  logoSeed?: string;
  description: string;
  longDescription?: string;
  problem?: string;
  solution?: string;
  stage: "Seed" | "Series A" | "Series B" | "Growth" | "Public";
  founded: string;
  location?: string;
  website?: string;
  team?: { name: string; role: string; image: string; prev?: string }[];
  techStack?: string[];
  metrics?: { label: string; value: string; trend: number }[];
  gallery?: string[];
  status: "Active" | "Pending" | "Acquired";
}

interface SkyContextType {
  user: User | null;
  session: Session | null;
  isAuthLoading: boolean;
  projects: Project[];
  portfolio: Project[];
  addToPortfolio: (project: Project) => void;
  removeFromPortfolio: (id: string) => void;
  addProject: (project: Omit<Project, 'id' | 'valuation' | 'qualityScore' | 'team' | 'metrics' | 'gallery'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
  isGuideOpen: boolean;
  setIsGuideOpen: (open: boolean) => void;
  signOut: () => void;
  refreshSession: () => void;
}

const SkyContext = createContext<SkyContextType | undefined>(undefined);
SkyContext.displayName = 'SkyContext';


const INITIAL_PROJECTS: Project[] = [
  {
    id: '1', name: "OrbitX Logistics", category: "Aerospace", valuation: 42000000, qualityScore: 94, status: "Active",
    image: "https://images.unsplash.com/photo-1657344956545-8f49e1b1f661?w=800&q=80",
    description: "Autonomous last-mile delivery for orbital space stations.",
    stage: "Series B", founded: "2024", location: "Mojave, CA"
  },
  {
    id: '2', name: "AeroDyne", category: "Aerospace", valuation: 90000000, qualityScore: 92, status: "Active",
    image: "https://images.unsplash.com/photo-1724147847437-57e20b6de1e5?w=800&q=80",
    description: "Hypersonic drone platforms for rapid cargo delivery.",
    stage: "Series A", founded: "2024", location: "Seattle, WA"
  },
  {
    id: '3', name: "Stellar Habitats", category: "Aerospace", valuation: 15000000, qualityScore: 88, status: "Active",
    image: "https://images.unsplash.com/photo-1541185933-710f50b90858?w=800&q=80",
    description: "Inflatable luxury modules for commercial space tourism.",
    stage: "Seed", founded: "2025", location: "Toulouse, FR"
  },
  {
    id: '4', name: "QuantumLeap", category: "Computing", valuation: 120000000, qualityScore: 96, status: "Active",
    image: "https://images.unsplash.com/photo-1611759386222-9ac905b251d0?w=800&q=80",
    description: "Quantum processors enabling instant cryptographic decryption and trajectory mapping.",
    stage: "Series B", founded: "2023", location: "Palo Alto, CA"
  },
  {
    id: '5', name: "Gaia Synthesis", category: "Biotech", valuation: 45000000, qualityScore: 89, status: "Active",
    image: "https://images.unsplash.com/photo-1601601319316-bace8ae2b548?w=800&q=80",
    description: "High-efficiency algae oxygen generators for deep space colony life support.",
    stage: "Series A", founded: "2024", location: "Berlin, DE"
  },
  {
    id: '6', name: "Helios Core", category: "Energy", valuation: 210000000, qualityScore: 91, status: "Active",
    image: "https://images.unsplash.com/photo-1734230066591-2700d85aaf11?w=800&q=80",
    description: "Compact magnetic confinement fusion reactors for portable base power.",
    stage: "Growth", founded: "2022", location: "Osaka, JP"
  },
  {
    id: '7', name: "NeuroLink", category: "Cybernetics", valuation: 85000000, qualityScore: 93, status: "Active",
    image: "https://images.unsplash.com/photo-1748194449456-a6a59f63dcc8?w=800&q=80",
    description: "Direct brain-computer interfaces for latency-free drone pilot control.",
    stage: "Series A", founded: "2025", location: "Austin, TX"
  },
  {
    id: '8', name: "Chrono-Stasis", category: "Medical", valuation: 55000000, qualityScore: 87, status: "Active",
    image: "https://images.unsplash.com/photo-1743763892188-df7d110ccf4a?w=800&q=80",
    description: "Advanced cryo-sleep pods for long-duration deep space transits.",
    stage: "Seed", founded: "2026", location: "Zurich, CH"
  },
  {
    id: '9', name: "Void Harvester", category: "Mining", valuation: 320000000, qualityScore: 90, status: "Active",
    image: "https://images.unsplash.com/photo-1697325320142-28beaededbf3?w=800&q=80",
    description: "Autonomous swarm drones for mineral extraction from near-Earth asteroids.",
    stage: "Series B", founded: "2023", location: "Perth, AU"
  },
  {
    id: '10', name: "Aether Sails", category: "Propulsion", valuation: 78000000, qualityScore: 95, status: "Active",
    image: "https://images.unsplash.com/photo-1605578997379-4a580bea5853?w=800&q=80",
    description: "Next-gen solar sail materials for fuel-free interplanetary cargo transport.",
    stage: "Series A", founded: "2024", location: "Cape Canaveral, FL"
  }
];

export const SkyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [portfolio, setPortfolio] = useState<Project[]>([]);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const toggleSidebar = () => setIsSidebarCollapsed(prev => !prev);
  const [isGuideOpen, setIsGuideOpen] = useState(false);


  const signOut = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setUser(null);
    setSession(null);
    toast.success("Signed Out", {
      description: "Session terminated."
    });
  };

  const refreshSession = () => {
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('auth_user');

    if (token && userStr) {
      try {
        const userData = JSON.parse(userStr);
        setUser(userData);
        setSession({ user: userData, token });
      } catch {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        setUser(null);
        setSession(null);
      }
    } else {
      setUser(null);
      setSession(null);
    }
  };


  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        const userStr = localStorage.getItem('auth_user');

        if (token && userStr) {
          try {
            const userData = JSON.parse(userStr);
            setUser(userData);
            setSession({ user: userData, token });
          } catch {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('auth_user');
            setUser(null);
            setSession(null);
          }
        } else {
          setUser(null);
          setSession(null);
        }
      } catch {
        setUser(null);
        setSession(null);
      } finally {
        if (mounted) {
          setIsAuthLoading(false);
        }
      }
    };

    initAuth();


    const handleStorageChange = () => {
      initAuth();
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      mounted = false;
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);


  useEffect(() => {
    const loadData = async () => {
      try {

        const resProj = await fetch(`${SERVER_URL}/global/projects`, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          }
        });
        if (resProj.ok) {
          const data = await resProj.json();
          if (data && data.length > 0) {
            setProjects(data);
          } else {

            await fetch(`${SERVER_URL}/global/projects`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${publicAnonKey}`
              },
              body: JSON.stringify(INITIAL_PROJECTS)
            });
            setProjects(INITIAL_PROJECTS);
          }
        }


        const resPort = await fetch(`${SERVER_URL}/global/portfolio`, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          }
        });
        if (resPort.ok) {
          const data = await resPort.json();
          setPortfolio(data || []);
        }
      } catch (e) {
        console.error("Failed to sync global data", e);
      }
    };
    loadData();
  }, []);


  const savePortfolio = async (newPortfolio: Project[]) => {
    setPortfolio(newPortfolio);
    try {
      await fetch(`${SERVER_URL}/global/portfolio`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify(newPortfolio)
      });
    } catch (e) {
      console.error("Save failed", e);
    }
  };


  const saveProjects = async (newProjects: Project[]) => {
    setProjects(newProjects);
    try {
      await fetch(`${SERVER_URL}/global/projects`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify(newProjects)
      });
    } catch (e) {
      console.error("Save failed", e);
    }
  };

  const addToPortfolio = (project: Project) => {
    if (!portfolio.find(p => p.id === project.id)) {
      savePortfolio([...portfolio, { ...project, status: 'Acquired' }]);
      toast.success(`${project.name} added to portfolio`, {
        description: "Asset acquisition confirmed.",
      });
    } else {
      toast.info(`${project.name} is already in portfolio`);
    }
  };

  const removeFromPortfolio = (id: string) => {
    const project = portfolio.find(p => p.id === id);
    savePortfolio(portfolio.filter(p => p.id !== id));
    toast.error(`${project?.name || 'Asset'} removed`, {
      description: "Asset liquidation complete."
    });
  };

  const addProject = (newProjectData: Omit<Project, 'id' | 'valuation' | 'qualityScore' | 'team' | 'metrics' | 'gallery'>) => {
    const newProject: Project = {
      ...newProjectData,
      id: uuidv4(),
      valuation: Math.floor(Math.random() * 50000000) + 1000000,
      qualityScore: Math.floor(Math.random() * 20) + 80,
      status: 'Active',
      founded: new Date().getFullYear().toString(),
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
    };

    saveProjects([newProject, ...projects]);

    toast.success("Project Initiated", {
      description: `${newProject.name} is now active in Hangar.`
    });
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    const newProjects = projects.map(p => p.id === id ? { ...p, ...updates } : p);
    const newPortfolio = portfolio.map(p => p.id === id ? { ...p, ...updates } : p);
    saveProjects(newProjects);
    savePortfolio(newPortfolio);

    toast.success("Data Synced", {
      description: "Project telemetry updated."
    });
  };

  return (
    <SkyContext.Provider value={{
      user,
      session,
      isAuthLoading,
      projects,
      portfolio,
      addToPortfolio,
      removeFromPortfolio,
      addProject,
      updateProject,
      isSidebarCollapsed,
      toggleSidebar,
      isGuideOpen,
      setIsGuideOpen,
      signOut,
      refreshSession
    }}>
      {children}
    </SkyContext.Provider>
  );
};

export const useSky = () => {
  const context = useContext(SkyContext);
  if (context === undefined) {

    return {
      user: null,
      session: null,
      isAuthLoading: false,
      projects: INITIAL_PROJECTS,
      portfolio: [],
      addToPortfolio: (p) => console.log(`[Fallback] Added ${p.name} to portfolio`),
      removeFromPortfolio: (id) => console.log(`[Fallback] Removed ${id} from portfolio`),
      addProject: () => console.log("[Fallback] Project added"),
      updateProject: () => console.log("[Fallback] Project updated"),
      isSidebarCollapsed: false,
      toggleSidebar: () => { },
      isGuideOpen: false,
      setIsGuideOpen: () => { },
      signOut: () => { },
      refreshSession: () => { }
    };
  }
  return context;
};