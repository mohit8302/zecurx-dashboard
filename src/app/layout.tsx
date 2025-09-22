import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Grid2X2, User, ShieldAlert, Search, Bell, Settings, BookOpen, Calendar, Target, Brain, Award, FileText, Users, Zap, Home, GraduationCap, Video, BarChart3 } from "lucide-react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZecurX Dashboard",
  description: "Student dashboard for training and career development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}> 
        <div className="min-h-screen bg-[var(--background)] relative overflow-hidden">
          {/* Background Effects */}
          <div className="fixed inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyber-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber-secondary/5 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-accent/3 rounded-full blur-3xl"></div>
          </div>
          
          {/* Main Layout Grid */}
          <div className="relative z-10 grid grid-rows-[auto_1fr] min-h-screen">
            
            {/* Header */}
            <header className="sticky top-0 z-50 border-b border-border-subtle panel-glass">
              <div className="mx-auto max-w-7xl px-6 py-4">
                <div className="flex items-center justify-between">
                  
                  {/* Logo & Brand */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="size-10 rounded-xl bg-gradient-to-br from-cyber-primary to-cyber-accent p-[1px]">
                          <div className="size-full rounded-xl bg-surface-1 flex items-center justify-center">
                            <span className="text-lg font-bold text-gradient-cyber font-mono">Zx</span>
                          </div>
                        </div>
                        <div className="absolute -inset-1 bg-gradient-to-br from-cyber-primary to-cyber-accent rounded-xl blur opacity-30"></div>
                      </div>
                      <div className="hidden sm:block">
                        <h1 className="text-heading-md text-gradient-cyber font-mono">ZecurX</h1>
                        <p className="text-caption text-text-muted">Cybersec Academy</p>
                      </div>
                    </div>
                  </div>

                  {/* Search & Quick Actions */}
                  <div className="hidden md:flex items-center gap-3 flex-1 max-w-lg mx-8">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-muted" />
                      <input 
                        type="text" 
                        placeholder="Search courses, docs, tools..."
                        className="input pl-10 pr-4 bg-surface-2/50 border-border-subtle focus:border-cyber-primary"
                      />
                    </div>
                  </div>

                  {/* User Actions */}
                  <div className="flex items-center gap-3">
                    <div className="hidden md:flex items-center gap-2">
                      <button className="btn btn-ghost size-10 p-0">
                        <Bell className="size-4" />
                      </button>
                      <button className="btn btn-ghost size-10 p-0">
                        <Settings className="size-4" />
                      </button>
                    </div>
                    
                    {/* User Profile */}
                    <div className="flex items-center gap-3 panel p-2 bg-surface-2/50">
                      <div className="size-8 rounded-lg bg-gradient-to-br from-cyber-success to-cyber-primary flex items-center justify-center">
                        <span className="text-xs font-bold text-white">AR</span>
                      </div>
                      <div className="hidden sm:block text-left">
                        <div className="text-body-sm font-medium text-text-primary">Alex Rock</div>
                        <div className="text-caption text-text-muted">Level 7 • 2,340 Zx</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Main Content Area */}
            <div className="flex max-w-7xl w-full mx-auto">
              
              {/* Sidebar Navigation */}
              <aside className="hidden lg:flex lg:flex-col w-72 p-6 gap-6">
                
                {/* Navigation Groups */}
                <nav className="space-y-6">
                  
                  {/* Primary Navigation */}
                  <div className="space-y-2">
                    <div className="text-overline text-text-muted mb-3">Dashboard</div>
                    <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-cyber-primary/10 border border-cyber-primary/20 text-cyber-primary transition-all duration-200 hover:bg-cyber-primary/15">
                      <Home className="size-5" />
                      <span className="font-medium">Overview</span>
                      <div className="ml-auto size-1.5 rounded-full bg-cyber-primary"></div>
                    </a>
                    <a href="/attendance" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface-2/50 transition-all duration-200">
                      <BarChart3 className="size-5" />
                      <span className="font-medium">Zx Points</span>
                      <div className="ml-auto text-caption px-2 py-1 rounded-full bg-cyber-success/20 text-cyber-success">+125</div>
                    </a>
                  </div>

                  {/* Learning Section */}
                  <div className="space-y-2">
                    <div className="text-overline text-text-muted mb-3">Learning</div>
                    <a href="/sessions" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface-2/50 transition-all duration-200">
                      <Video className="size-5" />
                      <span className="font-medium">Live Sessions</span>
                      <div className="ml-auto size-2 rounded-full bg-cyber-danger animate-pulse"></div>
                    </a>
                    <a href="/library" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface-2/50 transition-all duration-200">
                      <BookOpen className="size-5" />
                      <span className="font-medium">Library</span>
                    </a>
                    <a href="/assistant" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface-2/50 transition-all duration-200">
                      <Brain className="size-5" />
                      <span className="font-medium">AI Assistant</span>
                      <div className="ml-auto text-caption text-cyber-accent">AI</div>
                    </a>
                  </div>

                  {/* Progress Section */}
                  <div className="space-y-2">
                    <div className="text-overline text-text-muted mb-3">Progress</div>
                    <a href="/exams" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface-2/50 transition-all duration-200">
                      <FileText className="size-5" />
                      <span className="font-medium">Exams</span>
                    </a>
                    <a href="/certifications" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface-2/50 transition-all duration-200">
                      <Award className="size-5" />
                      <span className="font-medium">Certificates</span>
                    </a>
                    <a href="/career" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface-2/50 transition-all duration-200">
                      <GraduationCap className="size-5" />
                      <span className="font-medium">Career Hub</span>
                    </a>
                  </div>
                </nav>

                {/* Progress Card */}
                <div className="panel p-4 gradient-cyber relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-body-sm font-medium text-text-primary">Learning Progress</div>
                      <Zap className="size-4 text-cyber-warning" />
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-caption mb-1">
                          <span className="text-text-secondary">Current Level</span>
                          <span className="text-cyber-success font-medium">7 / 10</span>
                        </div>
                        <div className="h-2 bg-surface-3 rounded-full overflow-hidden">
                          <div className="h-full w-3/4 bg-gradient-to-r from-cyber-success to-cyber-primary rounded-full relative">
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                      <div className="text-caption text-text-muted">
                        340 Zx points to next level
                      </div>
                    </div>
                  </div>
                  <div className="grid-pattern"></div>
                </div>

                {/* Quick Stats */}
                <div className="text-caption text-text-muted text-center">
                  <div className="flex items-center justify-center gap-4">
                    <span>🔒 Secure</span>
                    <span>⚡ Fast</span>
                    <span>🎯 Focused</span>
                  </div>
                </div>
              </aside>

              {/* Main Content */}
              <main className="flex-1 p-6">
                <div className="animate-slide-up">
                  {children}
                </div>
              </main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
