import RingChart from "./components/RingChart";
import StackedBar from "./components/StackedBar";
import Pills from "./components/Pills";
import { Trophy, Target, BookOpen, Brain, Calendar, Users, Zap, TrendingUp, Shield, Award, Clock, ArrowRight, Play, Lock, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-8">
      
      {/* Welcome Hero Section */}
      <section className="relative">
        <div className="panel-glass p-8 gradient-cyber relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-caption text-cyber-primary font-mono">
                    <div className="size-2 rounded-full bg-cyber-primary animate-pulse"></div>
                    <span>LOGGED IN • LEVEL 7</span>
                  </div>
                  <h1 className="text-display-md text-gradient-cyber">
                    Welcome back, Alex
                  </h1>
                  <p className="text-body-lg text-text-secondary max-w-2xl">
                    Continue your cybersecurity journey. You're on track to become a certified penetration tester.
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <button className="btn btn-primary">
                    <Play className="size-4" />
                    Continue Learning
                  </button>
                  <button className="btn btn-secondary">
                    <Calendar className="size-4" />
                    View Schedule
                  </button>
                </div>
              </div>
              
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="panel p-6 bg-surface-1/50 border-cyber-primary/20">
                    <div className="text-center space-y-2">
                      <div className="text-display-sm text-gradient-cyber font-mono">2,340</div>
                      <div className="text-body-sm text-text-secondary">Zx Points</div>
                      <div className="flex items-center justify-center gap-1 text-caption text-cyber-success">
                        <TrendingUp className="size-3" />
                        <span>+125 today</span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-br from-cyber-primary/30 to-cyber-accent/30 rounded-xl blur opacity-50"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="dot-pattern"></div>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="panel-interactive p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-cyber-success/10 text-cyber-success group-hover:bg-cyber-success/20 transition-colors">
              <Trophy className="size-6" />
            </div>
            <div className="text-caption text-text-muted">This Week</div>
          </div>
          <div className="space-y-1">
            <div className="text-heading-lg text-text-primary">12</div>
            <div className="text-body-sm text-text-secondary">Completed Tasks</div>
            <div className="flex items-center gap-1 text-caption text-cyber-success">
              <TrendingUp className="size-3" />
              <span>+25% from last week</span>
            </div>
          </div>
        </div>

        <div className="panel-interactive p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-cyber-primary/10 text-cyber-primary group-hover:bg-cyber-primary/20 transition-colors">
              <Target className="size-6" />
            </div>
            <div className="text-caption text-text-muted">Progress</div>
          </div>
          <div className="space-y-1">
            <div className="text-heading-lg text-text-primary">7 / 10</div>
            <div className="text-body-sm text-text-secondary">Skill Level</div>
            <div className="h-2 bg-surface-3 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-cyber-primary to-cyber-accent rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="panel-interactive p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-cyber-accent/10 text-cyber-accent group-hover:bg-cyber-accent/20 transition-colors">
              <BookOpen className="size-6" />
            </div>
            <div className="text-caption text-text-muted">Learning</div>
          </div>
          <div className="space-y-1">
            <div className="text-heading-lg text-text-primary">23h</div>
            <div className="text-body-sm text-text-secondary">Time Studied</div>
            <div className="flex items-center gap-1 text-caption text-cyber-accent">
              <Clock className="size-3" />
              <span>2.5h average/day</span>
            </div>
          </div>
        </div>

        <div className="panel-interactive p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-cyber-secondary/10 text-cyber-secondary group-hover:bg-cyber-secondary/20 transition-colors">
              <Award className="size-6" />
            </div>
            <div className="text-caption text-text-muted">Achievements</div>
          </div>
          <div className="space-y-1">
            <div className="text-heading-lg text-text-primary">8</div>
            <div className="text-body-sm text-text-secondary">Badges Earned</div>
            <div className="flex items-center gap-1 text-caption text-cyber-secondary">
              <Star className="size-3" />
              <span>3 new this month</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="grid lg:grid-cols-3 gap-6">
        
        {/* Learning Progress Chart */}
        <div className="lg:col-span-2 panel p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-heading-md text-text-primary">Learning Progress</h3>
              <p className="text-body-sm text-text-secondary mt-1">Your skill development over time</p>
            </div>
            <Pills options={["7D", "1M", "3M", "1Y"]} />
          </div>
          
          <div className="h-64 rounded-xl bg-surface-2 gradient-cyber relative overflow-hidden">
            <div className="absolute inset-4 border border-cyber-primary/20 rounded-lg"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="text-center space-y-2">
                <div className="text-body-lg text-cyber-primary font-mono">Advanced Penetration Testing</div>
                <div className="text-caption text-text-muted">Interactive Chart Placeholder</div>
              </div>
            </div>
            <div className="grid-pattern"></div>
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="panel p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-heading-md text-text-primary">Next Sessions</h3>
            <button className="text-cyber-primary hover:text-cyber-primary/80 transition-colors">
              <ArrowRight className="size-4" />
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="panel-interactive p-4 bg-surface-2/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyber-danger/10 text-cyber-danger">
                  <div className="size-2 rounded-full bg-cyber-danger animate-pulse"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-body-sm font-medium text-text-primary">Ethical Hacking Lab</div>
                  <div className="text-caption text-text-muted">Today • 2:00 PM</div>
                </div>
                <button className="btn btn-ghost size-8 p-0">
                  <Play className="size-4" />
                </button>
              </div>
            </div>

            <div className="panel-interactive p-4 bg-surface-2/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyber-warning/10 text-cyber-warning">
                  <Clock className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-body-sm font-medium text-text-primary">Network Security</div>
                  <div className="text-caption text-text-muted">Tomorrow • 10:00 AM</div>
                </div>
              </div>
            </div>

            <div className="panel-interactive p-4 bg-surface-2/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-text-muted/10 text-text-muted">
                  <Lock className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-body-sm font-medium text-text-secondary">Advanced Forensics</div>
                  <div className="text-caption text-text-muted">Unlock at Level 8</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Achievements */}
      <section className="grid lg:grid-cols-3 gap-6">
        
        {/* Skills Radar */}
        <div className="panel p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-heading-md text-text-primary">Skill Assessment</h3>
            <Shield className="size-5 text-cyber-primary" />
          </div>
          
          <RingChart
            innerLabel="Overall Score"
            data={[
              { name: "Penetration Testing", value: 85, color: "var(--cyber-primary)" },
              { name: "Network Security", value: 72, color: "var(--cyber-accent)" },
              { name: "Digital Forensics", value: 58, color: "var(--cyber-secondary)" },
              { name: "Incident Response", value: 43, color: "var(--cyber-success)" },
            ]}
          />
          
          <div className="mt-4 space-y-2">
            {[
              { skill: "Penetration Testing", level: 85, color: "cyber-primary" },
              { skill: "Network Security", level: 72, color: "cyber-accent" },
              { skill: "Digital Forensics", level: 58, color: "cyber-secondary" },
              { skill: "Incident Response", level: 43, color: "cyber-success" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between text-caption">
                <span className="text-text-secondary">{item.skill}</span>
                <span className={`text-${item.color} font-medium`}>{item.level}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement Timeline */}
        <div className="panel p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-heading-md text-text-primary">Recent Achievements</h3>
            <Trophy className="size-5 text-cyber-warning" />
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyber-success/10 text-cyber-success">
                <Award className="size-4" />
              </div>
              <div className="flex-1">
                <div className="text-body-sm font-medium text-text-primary">Penetration Tester</div>
                <div className="text-caption text-text-muted">Completed advanced lab series</div>
              </div>
              <div className="text-caption text-text-muted">2d ago</div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyber-primary/10 text-cyber-primary">
                <Target className="size-4" />
              </div>
              <div className="flex-1">
                <div className="text-body-sm font-medium text-text-primary">Vulnerability Hunter</div>
                <div className="text-caption text-text-muted">Found 10 critical vulnerabilities</div>
              </div>
              <div className="text-caption text-text-muted">1w ago</div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyber-accent/10 text-cyber-accent">
                <Brain className="size-4" />
              </div>
              <div className="flex-1">
                <div className="text-body-sm font-medium text-text-primary">Quick Learner</div>
                <div className="text-caption text-text-muted">Completed 5 courses this month</div>
              </div>
              <div className="text-caption text-text-muted">2w ago</div>
            </div>
          </div>

          <button className="w-full mt-4 btn btn-ghost text-cyber-primary">
            View All Achievements
            <ArrowRight className="size-4" />
          </button>
        </div>

        {/* Learning Path */}
        <div className="panel p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-heading-md text-text-primary">Learning Path</h3>
            <div className="text-caption text-cyber-success font-medium">70% Complete</div>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-body-sm text-text-primary">Certified Ethical Hacker</span>
                <span className="text-caption text-cyber-success">✓</span>
              </div>
              <div className="h-1 bg-surface-3 rounded-full">
                <div className="h-full w-full bg-cyber-success rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-body-sm text-text-primary">Penetration Testing</span>
                <span className="text-caption text-cyber-primary">75%</span>
              </div>
              <div className="h-1 bg-surface-3 rounded-full">
                <div className="h-full w-3/4 bg-cyber-primary rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-body-sm text-text-secondary">Digital Forensics</span>
                <span className="text-caption text-text-muted">Locked</span>
              </div>
              <div className="h-1 bg-surface-3 rounded-full">
                <div className="h-full w-0 bg-text-muted rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-cyber-primary/10 to-cyber-accent/10 border border-cyber-primary/20">
            <div className="flex items-center gap-3">
              <Zap className="size-5 text-cyber-primary" />
              <div>
                <div className="text-body-sm font-medium text-text-primary">Next Milestone</div>
                <div className="text-caption text-text-muted">Complete 3 more labs to unlock certification exam</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activity Feed */}
      <section className="panel p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-heading-md text-text-primary">Recent Activity</h3>
          <div className="flex items-center gap-2">
            <div className="text-caption text-text-muted">Live updates</div>
            <div className="size-2 rounded-full bg-cyber-success animate-pulse"></div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="panel-interactive p-4 bg-surface-2/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyber-success/10 text-cyber-success">
                <Trophy className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-body-sm font-medium text-text-primary">Lab Completed</div>
                <div className="text-caption text-text-muted">Buffer Overflow Attack</div>
              </div>
            </div>
          </div>

          <div className="panel-interactive p-4 bg-surface-2/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyber-primary/10 text-cyber-primary">
                <Users className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-body-sm font-medium text-text-primary">Team Challenge</div>
                <div className="text-caption text-text-muted">Ranked #3 globally</div>
              </div>
            </div>
          </div>

          <div className="panel-interactive p-4 bg-surface-2/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyber-accent/10 text-cyber-accent">
                <Brain className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-body-sm font-medium text-text-primary">AI Session</div>
                <div className="text-caption text-text-muted">Malware Analysis Q&A</div>
              </div>
            </div>
          </div>

          <div className="panel-interactive p-4 bg-surface-2/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyber-secondary/10 text-cyber-secondary">
                <Award className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-body-sm font-medium text-text-primary">Badge Earned</div>
                <div className="text-caption text-text-muted">Social Engineering Master</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
