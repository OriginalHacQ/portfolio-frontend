"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skills = [
  { name: "Python", level: 70, color: "bg-chart-1" },
  { name: "HTML", level: 80, color: "bg-chart-2" },
  { name: "PHP", level: 85, color: "bg-chart-3" },
  { name: "Deep Research & Learning", level: 95, color: "bg-chart-4" },
  { name: "MYSQL", level: 80, color: "bg-chart-5" },
  { name: "GIT", level: 80, color: "bg-primary" },
]

const tools = [
  "PHP",
  "PYTHON",
  "MYSQL DATABASE",
  "HTML/CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Git",
  "Linux",
  "Docker",
  "AWS",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              About <span className="text-primary">Me</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Agyemang Kofi Hackman is a results-oriented professional with a BSc in Information Technology from the University of Ghana.
               I am currently a learning software engineer at Open Labs(NIIT), where I learn on IT solutions, web development, and networking.
               I am proficient in digital systems, PHP, and MySQL and uses both technical know-how and strategic leadership to provide solutions that have an impact. 
               In today's digital economy, his ability to combine technology and business acumen makes him a flexible leader.
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Currently working as an IT professional at KOMFO ANOKYE TEACHING HOSPITAL, where I lead IT initiatives and support hospital operations within IT field. 
              I am passionate about leveraging technology to solve complex problems and improve efficiency.
              I love exploring new technologies and contributing to open-source projects in my spare
              time.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <span className="text-4xl mb-2 block">🧠</span>
                  <div className="text-2xl font-bold text-card-foreground">50+</div>
                  <div className="text-sm text-muted-foreground">ML Models</div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <span className="text-4xl mb-2 block">📈</span>
                  <div className="text-2xl font-bold text-card-foreground">50+%</div>
        
                  <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-wrap gap-2">
              {tools.map((tool, index) => (
                <Badge key={index} variant="secondary" className="bg-secondary text-secondary-foreground">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-6">Skills & Expertise</h3>

            {skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-card-foreground">{skill.name}</span>
                  <span className="text-sm text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${skill.color} transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
