import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export default function ProjectCard({ 
  title, 
  description, 
  image, 
  technologies, 
  liveUrl, 
  githubUrl,
  featured = false 
}: ProjectCardProps) {

  return (
    <Card className={`group hover-elevate transition-all duration-300 ${featured ? 'ring-2 ring-primary/20' : ''}`}>
      <CardHeader className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          {featured && (
            <div className="absolute top-4 left-4 z-10">
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
                Featured
              </span>
            </div>
          )}
          <img 
            src={image} 
            alt={title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            data-testid={`img-project-${title.toLowerCase().replace(/\s+/g, '-')}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4 flex gap-2">
              {liveUrl && (
                <Button 
                  size="sm" 
                  onClick={() => window.open(liveUrl, '_blank')}
                  data-testid={`button-live-${title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  Live
                </Button>
              )}
              {githubUrl && (
                <Button 
                  size="sm" 
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  onClick={() => window.open(githubUrl, '_blank')}
                  data-testid={`button-github-${title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Github className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="text-lg mb-2">{title}</CardTitle>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="text-xs px-2 py-1 bg-muted/50 text-muted-foreground rounded border"
              data-testid={`tech-tag-${tech.toLowerCase()}`}
            >
              {tech}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}