import { Calendar, Code, Lightbulb, Trophy, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function Timeline() {
  const timelineEvents: TimelineEvent[] = [
    {
      year: "2017",
      title: "Started Web Development Journey",
      description: "Began learning HTML and CSS, fascinated by the power of creating digital experiences.",
      icon: <Code className="h-5 w-5" />
    },
    {
      year: "2019",
      title: "First Major Projects",
      description: "Completed several client websites, focusing on responsive design and user experience.",
      icon: <Trophy className="h-5 w-5" />
    },
    {
      year: "2021",
      title: "Expanded to Full-Stack",
      description: "Learned backend technologies to offer complete web solutions to clients.",
      icon: <Lightbulb className="h-5 w-5" />
    },
    {
      year: "2024",
      title: "AI Integration & Modern Solutions",
      description: "Incorporating AI tools and modern frameworks to deliver cutting-edge web applications.",
      icon: <Calendar className="h-5 w-5" />
    }
  ];

  const funFacts = [
    "Love minimalist UI design patterns",
    "Always learning new CSS techniques",
    "Passionate about web accessibility",
    "Enjoy solving complex coding challenges",
    "Obsessed with performance optimization",
    "Believer in semantic HTML structure"
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Development Timeline */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center">My Development Journey</h3>
            <div className="space-y-6">
              {timelineEvents.map((event, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                          {event.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-1 rounded">
                            {event.year}
                          </span>
                          <h4 className="font-semibold text-lg">{event.title}</h4>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Fun Facts */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-center flex items-center justify-center gap-2">
              <Heart className="h-6 w-6 text-red-500" />
              Things I Love
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {funFacts.map((fact, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                      <p className="text-sm font-medium">{fact}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}