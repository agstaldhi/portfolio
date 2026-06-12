import { Code2, Palette, Rocket, Users } from "lucide-react";

const About = () => {
  const skills = [
    { icon: Code2, name: "Python Development", level: 90 },
    { icon: Palette, name: "UI/UX Design", level: 85 },
    { icon: Rocket, name: "Backend Development", level: 80 },
    { icon: Users, name: "Team Collaboration", level: 95 },
  ];

  return (
    <section id="about" className="py-20 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Column - Image */}
          <div className="flex justify-center animate-fade-in">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-gradient-to-br from-primary to-secondary p-1">
                <div className="w-full h-full rounded-3xl bg-background flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-accent/20 flex items-center justify-center">
                    <span className="text-6xl">👨‍💻</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6 animate-fade-in">
            <p className="text-muted-foreground text-lg leading-relaxed">
              I am a Web Developer who is passionate about building clean and
              functional digital experiences. I possess expertise in both
              front-end and back-end development, with a primary focus on
              creating efficient web solutions.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Beyond the web world, I have a strong passion for Python
              Application Development. I enjoy leveraging Python to build
              desktop applications and scripting tools that can automate and
              solve complex problems.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed">
              I am always open to new projects and technological challenges.
              Let's build something great together!
            </p>

            {/* Skills */}
            <div className="space-y-4 pt-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="space-y-2 opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <skill.icon className="h-5 w-5 text-primary" />
                      <span className="font-medium text-foreground">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-muted-foreground text-sm">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
