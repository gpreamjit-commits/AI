import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Leaf, 
  ArrowRight, 
  ArrowLeft, 
  User, 
  Briefcase, 
  Apple,
  Clock
} from "lucide-react";
import { CheckInOption } from "@/components/wellness/CheckInOption";

const steps = [
  { title: "Personal Info", icon: User },
  { title: "Occupation", icon: Briefcase },
  { title: "Diet & Lifestyle", icon: Apple },
  { title: "Work Hours", icon: Clock },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    occupation: "",
    dietPreference: "",
    weekdayHours: "",
    weekendHours: "",
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-xl space-y-8 animate-fade-in">
        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-wellness-teal to-wellness-mint flex items-center justify-center shadow-glow">
              <Leaf className="w-7 h-7 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">Zen Life</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">Let's personalize your experience</h1>
          <p className="text-muted-foreground">Answer a few questions to get started</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2">
            {steps.map((step, index) => (
              <div key={step.title} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    index === currentStep
                      ? "bg-gradient-to-br from-wellness-teal to-wellness-mint text-primary-foreground shadow-glow"
                      : index < currentStep
                      ? "bg-status-good text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <step.icon className="w-5 h-5" />
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-8 h-1 rounded-full mx-1 ${
                      index < currentStep ? "bg-status-good" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <Card variant="glass" className="shadow-elevated">
          <CardHeader>
            <CardTitle className="text-xl text-center">{steps[currentStep].title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Personal Info */}
            {currentStep === 0 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="age">What's your age?</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter your age"
                    value={formData.age}
                    onChange={(e) => updateField("age", e.target.value)}
                    className="input-wellness text-center text-xl"
                    min={13}
                    max={100}
                  />
                </div>
                <div className="space-y-3">
                  <Label>Gender (optional)</Label>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <CheckInOption
                      label="Male"
                      selected={formData.gender === "male"}
                      onClick={() => updateField("gender", "male")}
                    />
                    <CheckInOption
                      label="Female"
                      selected={formData.gender === "female"}
                      onClick={() => updateField("gender", "female")}
                    />
                    <CheckInOption
                      label="Other"
                      selected={formData.gender === "other"}
                      onClick={() => updateField("gender", "other")}
                    />
                    <CheckInOption
                      label="Prefer not to say"
                      selected={formData.gender === "skip"}
                      onClick={() => updateField("gender", "skip")}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Occupation */}
            {currentStep === 1 && (
              <div className="space-y-3">
                <Label className="text-center block">What best describes you?</Label>
                <div className="flex flex-wrap gap-3 justify-center">
                  <CheckInOption
                    icon="🎓"
                    label="Student"
                    selected={formData.occupation === "student"}
                    onClick={() => updateField("occupation", "student")}
                  />
                  <CheckInOption
                    icon="💼"
                    label="Working Professional"
                    selected={formData.occupation === "professional"}
                    onClick={() => updateField("occupation", "professional")}
                  />
                  <CheckInOption
                    icon="🏠"
                    label="Homemaker"
                    selected={formData.occupation === "homemaker"}
                    onClick={() => updateField("occupation", "homemaker")}
                  />
                  <CheckInOption
                    icon="🌟"
                    label="Freelancer"
                    selected={formData.occupation === "freelancer"}
                    onClick={() => updateField("occupation", "freelancer")}
                  />
                </div>
              </div>
            )}

            {/* Step 3: Diet */}
            {currentStep === 2 && (
              <div className="space-y-3">
                <Label className="text-center block">What's your diet preference?</Label>
                <div className="flex flex-wrap gap-3 justify-center">
                  <CheckInOption
                    icon="🥗"
                    label="Vegetarian"
                    selected={formData.dietPreference === "veg"}
                    onClick={() => updateField("dietPreference", "veg")}
                    variant="good"
                  />
                  <CheckInOption
                    icon="🍖"
                    label="Non-Vegetarian"
                    selected={formData.dietPreference === "nonveg"}
                    onClick={() => updateField("dietPreference", "nonveg")}
                    variant="neutral"
                  />
                  <CheckInOption
                    icon="🌱"
                    label="Vegan"
                    selected={formData.dietPreference === "vegan"}
                    onClick={() => updateField("dietPreference", "vegan")}
                    variant="good"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Work Hours */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-center block">Typical weekday work/class hours</Label>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <CheckInOption
                      icon="😌"
                      label="< 6 hrs"
                      selected={formData.weekdayHours === "low"}
                      onClick={() => updateField("weekdayHours", "low")}
                      variant="good"
                    />
                    <CheckInOption
                      icon="⚖️"
                      label="6-8 hrs"
                      selected={formData.weekdayHours === "normal"}
                      onClick={() => updateField("weekdayHours", "normal")}
                      variant="neutral"
                    />
                    <CheckInOption
                      icon="😓"
                      label="> 8 hrs"
                      selected={formData.weekdayHours === "high"}
                      onClick={() => updateField("weekdayHours", "high")}
                      variant="bad"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label className="text-center block">Typical weekend work/class hours</Label>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <CheckInOption
                      icon="🌴"
                      label="None"
                      selected={formData.weekendHours === "none"}
                      onClick={() => updateField("weekendHours", "none")}
                      variant="good"
                    />
                    <CheckInOption
                      icon="📝"
                      label="1-4 hrs"
                      selected={formData.weekendHours === "low"}
                      onClick={() => updateField("weekendHours", "low")}
                      variant="neutral"
                    />
                    <CheckInOption
                      icon="💻"
                      label="> 4 hrs"
                      selected={formData.weekendHours === "high"}
                      onClick={() => updateField("weekendHours", "high")}
                      variant="bad"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-4">
              {currentStep > 0 && (
                <Button variant="outline" onClick={handleBack} className="flex-1">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              )}
              <Button variant="wellness" onClick={handleNext} className="flex-1">
                {currentStep === steps.length - 1 ? "Complete Setup" : "Continue"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Skip Option */}
        <p className="text-center text-sm text-muted-foreground">
          Step {currentStep + 1} of {steps.length}
        </p>
      </div>
    </div>
  );
}
