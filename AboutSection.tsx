
import Timeline from "./Timeline";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Zap, Users, Award } from "lucide-react";
export default function AboutSection() {
  const stats = [
    {
      icon: <Code className="h-6 w-6" />,
      label: "Years Experience",
      value: "7+",
      description: "Building web solutions"
    },
    {
      icon: <Award className="h-6 w-6" />,
      label: "Projects Completed",
      value: "150+",
      description: "Successful deliveries"
    },
    {
      icon: <Users className="h-6 w-6" />,
      label: "Happy Clients",
      value: "80+",
      description: "Satisfied customers"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      label: "Technologies",
      value: "25+",
      description: "Tools & frameworks"
    }
  ];
  const skills = [
    { name: "HTML5 & Semantic Markup", level: 95 },
    { name: "CSS3 & Modern Layouts", level: 92 },
    { name: "Responsive Design", level: 96 },
    { name: "JavaScript & DOM", level: 85 },
    { name: "Full-Stack Development", level: 80 },
    { name: "Web Accessibility", level: 90 }
  ];
  return (
    <section id="about" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About David</h2>
            <div className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed space-y-4">
              <p>
                I'm a passionate web developer with <strong>7 years of experience</strong> creating clean, 
                responsive, and user-friendly websites. I specialize in HTML and CSS, focusing on delivering 
                visually appealing and accessible designs.
              </p>
              <p>
                I'm detail-oriented, deadline-driven, and always open to new creative challenges. 
                <strong> I build full-stack applications</strong>, handling both frontend and backend development 
                to deliver complete web solutions.

              </p>
              <p className="text-primary font-semibold">
                Let's build something amazing together!
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center hover-elevate">
                <CardContent className="p-6">
                  <div className="text-primary mb-2 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="font-
medium mb-1">{stat.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {stat.description}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Skills Section */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold mb-8 text-center">Technical Skills</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index)
=> (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{skill.name}</span>

                      <span
 className="text-sm text-primary font-semibold">

                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-1000 ease-out"

                       style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Development Journey & Fun Facts */}
          <Timeline />
        </div>
      </div>
    </section>
  );
}

