import { Calendar, Clock, Users, Video, Play, ExternalLink, Star, Trophy, Target } from "lucide-react";

export default function SessionsPage() {
  return (
    <div className="space-y-8">
      
      {/* Page Header */}
      <section className="space-y-6">
        <div>
          <h1 className="text-display-md text-gradient-cyber">Live Sessions</h1>
          <p className="text-body-lg text-text-secondary mt-2">
            Join interactive cybersecurity training sessions led by industry experts
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="panel p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-cyber-success/10 text-cyber-success">
                <Trophy className="size-6" />
              </div>
              <div>
                <div className="text-heading-lg text-text-primary">12</div>
                <div className="text-body-sm text-text-secondary">Sessions Attended</div>
              </div>
            </div>
          </div>

          <div className="panel p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-cyber-primary/10 text-cyber-primary">
                <Clock className="size-6" />
              </div>
              <div>
                <div className="text-heading-lg text-text-primary">23h</div>
                <div className="text-body-sm text-text-secondary">Learning Time</div>
              </div>
            </div>
          </div>

          <div className="panel p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-cyber-accent/10 text-cyber-accent">
                <Star className="size-6" />
              </div>
              <div>
                <div className="text-heading-lg text-text-primary">4.8</div>
                <div className="text-body-sm text-text-secondary">Avg. Rating Given</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Now Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <h2 className="text-heading-lg text-text-primary">Live Now</h2>
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-cyber-danger animate-pulse"></div>
            <span className="text-caption text-cyber-danger font-medium">LIVE</span>
          </div>
        </div>

        <div className="panel-glass p-6 glow-pink">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex-1 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-caption px-3 py-1 rounded-full bg-cyber-danger/20 text-cyber-danger font-medium">
                    LIVE SESSION
                  </span>
                  <span className="text-caption text-text-muted">Started 15 minutes ago</span>
                </div>
                <h3 className="text-heading-md text-text-primary">
                  Advanced Penetration Testing: Buffer Overflow Attacks
                </h3>
                <p className="text-body-sm text-text-secondary">
                  Learn to identify and exploit buffer overflow vulnerabilities in real-world applications with hands-on demos and live coding.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-body-sm text-text-secondary">
                  <Users className="size-4" />
                  <span>127 participants</span>
                </div>
                <div className="flex items-center gap-2 text-body-sm text-text-secondary">
                  <Clock className="size-4" />
                  <span>45 min remaining</span>
                </div>
                <div className="flex items-center gap-2 text-body-sm text-text-secondary">
                  <Target className="size-4" />
                  <span>Level 6-8</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="btn btn-primary">
                <Play className="size-4" />
                Join Session
              </button>
              <button className="btn btn-secondary">
                <ExternalLink className="size-4" />
                Open in Teams
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Sessions */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-heading-lg text-text-primary">Upcoming Sessions</h2>
          <button className="btn btn-ghost text-cyber-primary">
            <Calendar className="size-4" />
            View Calendar
          </button>
        </div>

        <div className="grid gap-6">
          
          {/* Today's Sessions */}
          <div className="space-y-4">
            <h3 className="text-heading-sm text-text-primary">Today</h3>
            <div className="grid gap-4">
              
              <div className="panel-interactive p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-caption px-3 py-1 rounded-full bg-cyber-warning/20 text-cyber-warning font-medium">
                        2:00 PM
                      </span>
                      <span className="text-caption text-text-muted">60 minutes</span>
                    </div>
                    <div>
                      <h4 className="text-heading-sm text-text-primary">
                        Ethical Hacking Fundamentals
                      </h4>
                      <p className="text-body-sm text-text-secondary mt-1">
                        Introduction to ethical hacking methodologies and tools. Perfect for beginners.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2 text-caption text-text-muted">
                        <Users className="size-3" />
                        <span>45 registered</span>
                      </div>
                      <div className="flex items-center gap-2 text-caption text-text-muted">
                        <Target className="size-3" />
                        <span>Beginner</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="btn btn-primary">
                      <Calendar className="size-4" />
                      Set Reminder
                    </button>
                    <button className="btn btn-secondary">
                      View Details
                    </button>
                  </div>
                </div>
              </div>

              <div className="panel-interactive p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-caption px-3 py-1 rounded-full bg-cyber-primary/20 text-cyber-primary font-medium">
                        4:30 PM
                      </span>
                      <span className="text-caption text-text-muted">90 minutes</span>
                    </div>
                    <div>
                      <h4 className="text-heading-sm text-text-primary">
                        Network Security Deep Dive
                      </h4>
                      <p className="text-body-sm text-text-secondary mt-1">
                        Advanced network security concepts including IDS/IPS, firewalls, and threat detection.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2 text-caption text-text-muted">
                        <Users className="size-3" />
                        <span>28 registered</span>
                      </div>
                      <div className="flex items-center gap-2 text-caption text-text-muted">
                        <Target className="size-3" />
                        <span>Intermediate</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="btn btn-primary">
                      <Calendar className="size-4" />
                      Set Reminder
                    </button>
                    <button className="btn btn-secondary">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tomorrow's Sessions */}
          <div className="space-y-4">
            <h3 className="text-heading-sm text-text-primary">Tomorrow</h3>
            <div className="grid gap-4">
              
              <div className="panel-interactive p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-caption px-3 py-1 rounded-full bg-cyber-success/20 text-cyber-success font-medium">
                        10:00 AM
                      </span>
                      <span className="text-caption text-text-muted">2 hours</span>
                    </div>
                    <div>
                      <h4 className="text-heading-sm text-text-primary">
                        Malware Analysis Workshop
                      </h4>
                      <p className="text-body-sm text-text-secondary mt-1">
                        Hands-on malware analysis using industry-standard tools and techniques. Includes live demos.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2 text-caption text-text-muted">
                        <Users className="size-3" />
                        <span>22 registered</span>
                      </div>
                      <div className="flex items-center gap-2 text-caption text-text-muted">
                        <Target className="size-3" />
                        <span>Advanced</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="btn btn-primary">
                      <Calendar className="size-4" />
                      Set Reminder
                    </button>
                    <button className="btn btn-secondary">
                      View Details
                    </button>
                  </div>
                </div>
              </div>

              <div className="panel-interactive p-6 opacity-60">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-caption px-3 py-1 rounded-full bg-text-muted/20 text-text-muted font-medium">
                        3:00 PM
                      </span>
                      <span className="text-caption text-text-muted">75 minutes</span>
                      <span className="text-caption px-2 py-1 rounded bg-cyber-secondary/20 text-cyber-secondary">
                        Level 8+ Required
                      </span>
                    </div>
                    <div>
                      <h4 className="text-heading-sm text-text-secondary">
                        Advanced Digital Forensics
                      </h4>
                      <p className="text-body-sm text-text-muted mt-1">
                        Master-level digital forensics techniques for incident response and criminal investigations.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2 text-caption text-text-muted">
                        <Users className="size-3" />
                        <span>12 registered</span>
                      </div>
                      <div className="flex items-center gap-2 text-caption text-text-muted">
                        <Target className="size-3" />
                        <span>Expert</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="btn btn-secondary" disabled>
                      Locked
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Session History */}
      <section className="space-y-4">
        <h2 className="text-heading-lg text-text-primary">Recent Sessions</h2>
        
        <div className="panel p-6">
          <div className="space-y-4">
            {[
              {
                title: "Web Application Security Testing",
                date: "2 days ago",
                duration: "90 min",
                rating: 5,
                status: "completed"
              },
              {
                title: "Social Engineering Awareness",
                date: "1 week ago", 
                duration: "60 min",
                rating: 4,
                status: "completed"
              },
              {
                title: "Incident Response Procedures",
                date: "1 week ago",
                duration: "2 hours",
                rating: 5,
                status: "completed"
              }
            ].map((session, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-surface-2/50 hover:bg-surface-2 transition-colors">
                <div className="space-y-1">
                  <h4 className="text-body-sm font-medium text-text-primary">{session.title}</h4>
                  <div className="flex items-center gap-4 text-caption text-text-muted">
                    <span>{session.date}</span>
                    <span>{session.duration}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`size-3 ${i < session.rating ? 'text-cyber-warning fill-cyber-warning' : 'text-text-muted'}`} 
                      />
                    ))}
                  </div>
                  <button className="btn btn-ghost text-cyber-primary">
                    View Recording
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


