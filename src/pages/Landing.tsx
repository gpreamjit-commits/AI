import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Leaf, 
  Brain, 
  Moon, 
  Activity, 
  Heart, 
  Shield, 
  Sparkles,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import heroImage from "@/assets/hero-wellness.jpg";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description: "Smart algorithms analyze your daily habits and provide personalized insights."
  },
  {
    icon: Moon,
    title: "Sleep Optimization",
    description: "Track sleep patterns and get recommendations for better rest."
  },
  {
    icon: Activity,
    title: "Activity Tracking",
    description: "Monitor physical activity levels and stay motivated to move more."
  },
  {
    icon: Heart,
    title: "Stress Detection",
    description: "Early detection of stress patterns with actionable coping strategies."
  }
];

const benefits = [
  "Daily check-in takes less than 2 minutes",
  "Personalized lifestyle recommendations",
  "Weekly progress reports and trends",
  "AI coach available 24/7",
  "Privacy-first data handling"
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-hero-gradient">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/60 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-wellness-teal to-wellness-mint flex items-center justify-center shadow-glow">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">Zen Life</span>
            </Link>
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link to="/signup">
                <Button variant="wellness" size="sm">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-wellness-teal-light text-primary text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                AI-Powered Wellness Platform
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Transform Your{" "}
                <span className="gradient-text">Lifestyle</span>{" "}
                with AI Guidance
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                Discover patterns in your daily habits, reduce stress, and build a healthier 
                lifestyle with our intelligent wellness companion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/signup">
                  <Button variant="wellness" size="xl" className="w-full sm:w-auto">
                    Start Your Journey
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto">
                    Already a member?
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="relative rounded-3xl overflow-hidden shadow-elevated">
                <img 
                  src={heroImage} 
                  alt="Wellness journey" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>
              {/* Floating Cards */}
              <Card variant="glass" className="absolute -left-4 top-1/4 p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-status-good/20 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-status-good" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Stress Level</p>
                    <p className="text-sm text-status-good">Low</p>
                  </div>
                </div>
              </Card>
              <Card variant="glass" className="absolute -right-4 bottom-1/4 p-4 animate-float" style={{ animationDelay: "1s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-wellness-teal/20 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-wellness-teal" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Wellness Score</p>
                    <p className="text-sm text-wellness-teal">85/100</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Wellness Tracking
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered platform analyzes multiple aspects of your lifestyle to provide 
              holistic insights and actionable recommendations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                variant="glass" 
                className="p-6 hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-2xl bg-wellness-teal-light flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Why Choose <span className="gradient-text">Zen Life</span>?
              </h2>
              <p className="text-muted-foreground">
                We believe in making wellness simple, accessible, and effective. 
                Our platform is designed to fit seamlessly into your daily routine.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-status-good/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-status-good" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Card variant="wellness" className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <Shield className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Privacy First</h3>
                  <p className="text-sm text-muted-foreground">Your data, your control</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-6">
                This application provides lifestyle awareness and improvement guidance only. 
                It does not diagnose, treat, or replace professional medical consultation.
              </p>
              <div className="flex gap-4">
                <Button variant="soft" size="sm">Download Data</Button>
                <Button variant="ghost" size="sm">Delete Data</Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card variant="glass" className="p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Transform Your Life?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join thousands of users who have improved their lifestyle with our AI-powered platform.
              Start your wellness journey today.
            </p>
            <Link to="/signup">
              <Button variant="wellness" size="xl">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground">Zen Life</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Zen Life. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
