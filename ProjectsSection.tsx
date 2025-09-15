import ProjectCard from "./ProjectCard";
import CodeSnippet from "./CodeSnippet";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Globe, Star } from "lucide-react";

// Import project images
import healthProjectImage from "@assets/generated_images/Health_website_project_showcase_1a080039.png";
import worldProjectImage from "@assets/generated_images/World-themed_web_projects_4aef8f24.png";
import solarProjectImage from "@assets/generated_images/Solar_system_web_project_c8d0df77.png";
import webDesignShowcase from "@assets/generated_images/Web_design_portfolio_showcase_3d2a1b76.png";

export default function ProjectsSection() {
  // Sample HTML/CSS code snippets for display
  const responsiveCardCSS = `.modern-card {
  background: linear-gradient(145deg, #f0f0f0, #cacaca);
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 
    20px 20px 40px #bebebe,
    -20px -20px 40px #ffffff;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.modern-card:hover {
  transform: translateY(-10px);
  box-shadow: 
    30px 30px 60px #bebebe,
    -30px -30px 60px #ffffff;
}`;

  const planetCSS = `.solar-system {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  perspective: 1000px;
}

.planet-card {
  background: radial-gradient(circle at 30% 30%, 
    rgba(255,255,255,0.2), 
    rgba(0,0,0,0.8));
  border-radius: 50%;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-style: preserve-3d;
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  0% { transform: rotateY(0deg); }
  100% { transform: rotateY(360deg); }
}`;

  const worldMapHTML = `<div class="world-container">
  <div class="country-card" data-country="usa">
    <img src="flags/usa.svg" alt="USA Flag">
    <h3>United States</h3>
    <p>Population: 331M</p>
  </div>
  
  <div class="country-card" data-country="japan">
    <img src="flags/japan.svg" alt="Japan Flag">
    <h3>Japan</h3>
    <p>Population: 125M</p>
  </div>
  
  <div class="interactive-map">
    <svg viewBox="0 0 1000 500">
      <!-- Interactive world map paths -->
    </svg>
  </div>
</div>`;

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects & Code</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Showcasing 7 years of HTML, CSS, and full-stack development expertise through 
              interactive projects and clean code examples.
            </p>
          </div>

          {/* AI Creations Section */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">AI Creations</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <ProjectCard
                title="Fruit & Health Website"
                description="A responsive health-focused website built using HTML and CSS. Features modern design patterns, mobile-first approach, and accessibility optimization."
                image={healthProjectImage}
                technologies={['HTML5', 'CSS3', 'Responsive Design', 'Accessibility', 'Mobile-First']}
                liveUrl="https://fruitandhealth.netlify.app"
                featured={true}
              />
              
              <ProjectCard
                title="AI-Powered Web Apps"
                description="Collection of modern web applications integrating AI features with clean HTML/CSS foundations and interactive user interfaces."
                image={webDesignShowcase}
                technologies={['HTML5', 'CSS3', 'JavaScript', 'AI Integration', 'Modern UI']}
              />
            </div>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Modern CSS Techniques</CardTitle>
              </CardHeader>
              <CardContent>
                <CodeSnippet
                  title="Neumorphism Card Design"
                  language="css"
                  code={responsiveCardCSS}
                />
              </CardContent>
            </Card>
          </div>

          {/* World-themed Projects */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <Globe className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">World & Geography Projects</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <ProjectCard
                title="Interactive Country Cards"
                description="Dynamic country information cards with flags, statistics, and hover effects. Built with semantic HTML and modern CSS Grid layouts."
                image={worldProjectImage}
                technologies={['HTML5', 'CSS Grid', 'Flexbox', 'SVG Flags', 'Animations']}
              />
              
              <Card>
                <CardHeader>
                  <CardTitle>Interactive World Map HTML</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeSnippet
                    title="Country Cards Structure"
                    language="html"
                    code={worldMapHTML}
                  />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Solar System Projects */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Star className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Solar System & Space Projects</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ProjectCard
                title="CSS Solar System"
                description="Interactive solar system with planets positioned using CSS Grid, featuring gradients, animations, and 3D transforms for realistic space experience."
                image={solarProjectImage}
                technologies={['CSS3', 'CSS Grid', '3D Transforms', 'Keyframe Animations', 'Gradients']}
              />
              
              <Card>
                <CardHeader>
                  <CardTitle>3D Planet Animation CSS</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeSnippet
                    title="Planet Rotation & Grid"
                    language="css"
                    code={planetCSS}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}