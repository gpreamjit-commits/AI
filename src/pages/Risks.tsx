import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Info,
  ChevronDown,
  ChevronUp,
  Activity,
  Moon,
  Smartphone,
  Brain,
  Utensils,
  Eye,
  Clock,
  Zap,
  ShieldAlert
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStorage } from "@/context/StorageContext";

interface RiskData {
  id: string;
  title: string;
  category: string;
  awarenessLevel: "Low" | "Moderate" | "High";
  why: string;
  focus: string;
  factors: string[];
}

const SECTIONS = [
  { id: "muscle", title: "Muscle & Posture Awareness", icon: Activity },
  { id: "hormonal", title: "Hormonal & Metabolic", icon: Zap },
  { id: "sleep", title: "Sleep & Energy", icon: Moon },
  { id: "mental", title: "Mental & Nervous System", icon: Brain },
  { id: "digital", title: "Digital & Behavioral", icon: Smartphone },
  { id: "diet", title: "Diet & Appearance", icon: Utensils },
  { id: "sensory", title: "Sensory & Fatigue", icon: Eye },
  { id: "routine", title: "Routine & Lifestyle Balance", icon: Clock },
];

export default function Risks() {
  const { dailyEntries } = useStorage();
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  // Helper to determine risk based on simple heuristics from last entry
  // In a real app, this would be much more complex
  const determineRisk = (
    baseLevel: "Low" | "Moderate" | "High",
    condition: boolean | undefined
  ): "Low" | "Moderate" | "High" => {
    if (condition === true) return "High";
    return baseLevel;
  };

  const lastEntry = dailyEntries[dailyEntries.length - 1];
  const hasPoorSleep = lastEntry?.sleepDuration === "low" || lastEntry?.lateSleep;
  const hasHighScreen = lastEntry?.screenTime === "high";
  const hasStress = lastEntry?.mood === "stressed";
  const hasSedentary = lastEntry?.activity === "none";
  const hasPoorDiet = lastEntry?.breakfast === "skipped" || lastEntry?.dinner === "heavy";

  const toggleExpand = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const getAwarenessBadgeColor = (level: string) => {
    switch (level) {
      case "Low": return "bg-status-good/10 text-status-good border-status-good/20";
      case "Moderate": return "bg-status-warning/10 text-status-warning border-status-warning/20";
      case "High": return "bg-status-danger/10 text-status-danger border-status-danger/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  // RISK DATA DEFINITION
  const risks: RiskData[] = [
    // 1. Muscle & Posture
    {
      id: "apt",
      title: "Anterior Pelvic Tilt",
      category: "muscle",
      awarenessLevel: determineRisk("Low", hasSedentary),
      why: "Prolonged sitting can tighten hip flexors.",
      focus: "Hip flexor stretches and core strengthening.",
      factors: ["Sedentary routine", "Weak core execution"]
    },
    {
      id: "fhp",
      title: "Forward Head Posture",
      category: "muscle",
      awarenessLevel: determineRisk("Moderate", hasHighScreen),
      why: "Looking down at screens shifts head weight forward.",
      focus: "Chin tucks and raising screen to eye level.",
      factors: ["High screen time", "Poor ergonomics"]
    },
    {
      id: "rounded_shoulders",
      title: "Rounded Shoulders",
      category: "muscle",
      awarenessLevel: determineRisk("Low", hasSedentary),
      why: "Slouching while working weakens upper back muscles.",
      focus: "Chest openers and scapular retractions.",
      factors: ["Desk posture", "Tight chest muscles"]
    },
    {
      id: "lower_back",
      title: "Lower Back Stiffness",
      category: "muscle",
      awarenessLevel: determineRisk("Low", hasSedentary),
      why: "Lack of movement reduces spinal lubrication.",
      focus: "Cat-cow stretches and walking breaks.",
      factors: ["Prolonged sitting", "Weak glutes"]
    },
    {
      id: "neck_tightness",
      title: "Neck & Shoulder Tightness",
      category: "muscle",
      awarenessLevel: determineRisk("Moderate", hasStress),
      why: "Stress often causes unconscious shoulder shrugging.",
      focus: "Neck rolls and progressive relaxation.",
      factors: ["Stress tension", "Static posture"]
    },

    // 2. Hormonal & Metabolic
    {
      id: "pcod",
      title: "PCOD / PCOS Lifestyle Risk",
      category: "hormonal",
      awarenessLevel: determineRisk("Low", hasPoorDiet || hasSedentary),
      why: "Insulin resistance from diet/inactivity can exacerbate symptoms.",
      focus: "Whole foods diet and consistent exercise.",
      factors: ["Dietary quality", "Physical activity"]
    },
    {
      id: "hormonal_imbalance",
      title: "Hormonal Imbalance",
      category: "hormonal",
      awarenessLevel: determineRisk("Low", hasPoorSleep || hasStress),
      why: "Cortisol (stress) and lack of sleep disrupt hormone regulation.",
      focus: "Stress management and sleep hygiene.",
      factors: ["Chronic stress", "Sleep debt"]
    },
    {
      id: "insulin_resistance",
      title: "Insulin Resistance Awareness",
      category: "hormonal",
      awarenessLevel: determineRisk("Low", hasPoorDiet),
      why: "Frequent spikes in blood sugar can reduce insulin sensitivity.",
      focus: "Balanced meals with fiber and protein.",
      factors: ["Sugar intake", "Meal timing"]
    },
    {
      id: "thyroid",
      title: "Thyroid Lifestyle Risk",
      category: "hormonal",
      awarenessLevel: "Low",
      why: "Chronic stress and nutrient deficiencies can impact thyroid function.",
      focus: "Nutrient-dense diet and stress reduction.",
      factors: ["Stress load", "Nutrient intake"]
    },

    // 3. Sleep & Energy
    {
      id: "sleep_debt",
      title: "Chronic Sleep Debt",
      category: "sleep",
      awarenessLevel: determineRisk("Low", hasPoorSleep),
      why: "Consistently getting less sleep than needed accumulates 'debt'.",
      focus: "Prioritizing 7-9 hours of sleep nightly.",
      factors: ["Short sleep duration", "Inconsistent wake times"]
    },
    {
      id: "circadian",
      title: "Circadian Rhythm Disruption",
      category: "sleep",
      awarenessLevel: determineRisk("Low", lastEntry?.lateSleep),
      why: "Light exposure at night disrupts your body's internal clock.",
      focus: "Morning sunlight and dim nights.",
      factors: ["Late night light", "Irregular schedule"]
    },
    {
      id: "daytime_fatigue",
      title: "Daytime Fatigue Syndrome",
      category: "sleep",
      awarenessLevel: determineRisk("Low", hasPoorSleep || hasPoorDiet),
      why: "Poor sleep quality or nutritional gaps.",
      focus: "Sleep quality improvement and hydration.",
      factors: ["Non-restorative sleep", "Dehydration"]
    },
    {
      id: "social_jetlag",
      title: "Social Jet Lag",
      category: "sleep",
      awarenessLevel: "Low",
      why: "Shifting sleep schedules drastically on weekends.",
      focus: "Consistent wake-up times everyday.",
      factors: ["Weekend sleep shifts"]
    },

    // 4. Mental & Nervous System
    {
      id: "chronic_stress",
      title: "Chronic Stress Load",
      category: "mental",
      awarenessLevel: determineRisk("Low", hasStress),
      why: "Extended periods of unmanaged pressure.",
      focus: "Daily mindfulness and boundary setting.",
      factors: ["High perceived stress", "Lack of downtime"]
    },
    {
      id: "burnout",
      title: "Early Burnout Awareness",
      category: "mental",
      awarenessLevel: determineRisk("Low", hasStress && hasPoorSleep),
      why: "Exhaustion mixed with cynicism and inefficacy.",
      focus: "Restorative rest and disconnecting from work.",
      factors: ["Emotional exhaustion", "Overwork"]
    },
    {
      id: "decision_fatigue",
      title: "Decision Fatigue",
      category: "mental",
      awarenessLevel: "Moderate",
      why: "Overloading the brain with too many choices daily.",
      focus: "Routine simplification and meal planning.",
      factors: ["High cognitive load"]
    },
    {
      id: "mental_exhaustion",
      title: "Mental Exhaustion",
      category: "mental",
      awarenessLevel: determineRisk("Low", hasStress),
      why: "Intense cognitive demand without adequate breaks.",
      focus: "Regular brain breaks (Pomodoro technique).",
      factors: ["Continuous focus time"]
    },

    // 5. Digital & Behavioral
    {
      id: "digital_addiction",
      title: "Digital Addiction Risk",
      category: "digital",
      awarenessLevel: determineRisk("Moderate", hasHighScreen),
      why: "Compulsive need to check devices or scroll.",
      focus: "Digital detox periods and app limits.",
      factors: ["High screen time", "Frequent checking"]
    },
    {
      id: "dopamine",
      title: "Dopamine Dysregulation",
      category: "digital",
      awarenessLevel: determineRisk("Low", hasHighScreen),
      why: "Overstimulation from quick digital rewards (likes, shorts).",
      focus: "Low-dopamine activities (reading, walking).",
      factors: ["Short-form content consumption"]
    },
    {
      id: "attention_frag",
      title: "Attention Fragmentation",
      category: "digital",
      awarenessLevel: determineRisk("Moderate", hasHighScreen),
      why: "Constant multitasking and notifications.",
      focus: "Deep work sessions and turning off alerts.",
      factors: ["Notification frequency"]
    },

    // 6. Diet & Appearance
    {
      id: "acne",
      title: "Acne (Lifestyle-Associated)",
      category: "diet",
      awarenessLevel: determineRisk("Low", hasPoorDiet || hasStress),
      why: "Dietary sugar, dairy, or high stress levels.",
      focus: "Anti-inflammatory foods and skin hygiene.",
      factors: ["Dietary triggers", "Stress hormones"]
    },
    {
      id: "hair_fall",
      title: "Hair Fall Awareness",
      category: "diet",
      awarenessLevel: determineRisk("Low", hasStress || hasPoorDiet),
      why: "Nutrient deficiencies or telogen effluvium from stress.",
      focus: "Protein intake and stress management.",
      factors: ["Nutritional gaps", "Stress events"]
    },
    {
      id: "weight",
      title: "Weight Management Issues",
      category: "diet",
      awarenessLevel: determineRisk("Low", hasPoorDiet || hasSedentary),
      why: "Caloric imbalance or metabolic slowdown.",
      focus: "Portion control and increased NEAT activity.",
      factors: ["Activity level", "Caloric density"]
    },
    {
      id: "bloating",
      title: "Bloating & Discomfort",
      category: "diet",
      awarenessLevel: determineRisk("Low", hasPoorDiet),
      why: "Eating too fast, food sensitivities, or stress eating.",
      focus: "Mindful eating and chewing thoroughly.",
      factors: ["Eating speed", "Food choices"]
    },

    // 7. Sensory & Fatigue
    {
      id: "eye_strain",
      title: "Digital Eye Strain",
      category: "sensory",
      awarenessLevel: determineRisk("High", hasHighScreen),
      why: "Prolonged focus on backlit screens.",
      focus: "20-20-20 rule and blue light filters.",
      factors: ["Screen duration", "Lighting contrast"]
    },
    {
      id: "head_heaviness",
      title: "Head Heaviness",
      category: "sensory",
      awarenessLevel: determineRisk("Low", hasStress || hasPoorSleep),
      why: "Tension or mental fatigue.",
      focus: "Hydration and fresh air.",
      factors: ["Mental fatigue", "Dehydration"]
    },
    {
      id: "low_energy",
      title: "Low Physical Energy",
      category: "sensory",
      awarenessLevel: determineRisk("Low", hasSedentary),
      why: "Deconditioning or lack of movement.",
      focus: "Regular cardiovascular movement.",
      factors: ["Sedentary behavior"]
    },

    // 8. Routine & Balance
    {
      id: "work_life",
      title: "Work–Life Imbalance",
      category: "routine",
      awarenessLevel: determineRisk("Moderate", hasStress),
      why: "Blurring boundaries between professional and personal time.",
      focus: "Strict finish lines for work days.",
      factors: ["Late work hours"]
    },
    {
      id: "instability",
      title: "Lifestyle Instability",
      category: "routine",
      awarenessLevel: "Low",
      why: "Irregular meal and sleep timings.",
      focus: "Creating a predictable daily rhythm.",
      factors: ["Routine inconsistency"]
    },
    {
      id: "recovery",
      title: "Poor Recovery Capacity",
      category: "routine",
      awarenessLevel: determineRisk("Low", hasPoorSleep),
      why: "Inadequate downtimes between stressors.",
      focus: "Active recovery (stretching, nature walks).",
      factors: ["Lack of rest days"]
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in pb-10">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-primary" />
            Lifestyle Risk Awareness
          </h1>
          <p className="text-muted-foreground mt-1">
            Understand potential lifestyle-related concerns based on your behavior patterns.
          </p>
        </div>

        {/* Mandatory Disclaimer */}
        <Card variant="wellness" className="border-l-4 border-l-status-warning">
          <CardContent className="pt-6 pb-6 flex gap-4">
            <AlertTriangle className="w-5 h-5 text-status-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground mb-1">Health Disclaimer</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This information is provided for <strong>lifestyle awareness only</strong>. It does not diagnose, treat, or replace professional medical consultation. If you are experiencing symptoms, please consult a qualified healthcare provider.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Sections */}
        {SECTIONS.map((section) => (
          <div key={section.id} className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                <section.icon className="w-4 h-4" />
              </div>
              {section.title}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-4">
              {risks.filter(r => r.category === section.id).map((risk) => (
                <Card
                  key={risk.id}
                  className={cn(
                    "border transition-all duration-300 overflow-hidden group",
                    expandedCard === risk.id ? "ring-1 ring-primary/20 shadow-elevated" : "hover:shadow-card bg-card/50 backdrop-blur-sm"
                  )}
                >
                  <div
                    className="p-5 cursor-pointer"
                    onClick={() => toggleExpand(risk.id)}
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {risk.title}
                        </h3>
                        <div className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-2 border",
                          getAwarenessBadgeColor(risk.awarenessLevel)
                        )}>
                          {risk.awarenessLevel} Awareness
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full text-muted-foreground">
                        {expandedCard === risk.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  {/* Expandable Content */}
                  {expandedCard === risk.id && (
                    <div className="px-5 pb-5 pt-0 animate-fade-in">
                      <div className="pt-4 border-t border-border/50 space-y-4">
                        <div>
                          <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">
                            Why this may be happening
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {risk.why}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">
                            Lifestyle Improvement Focus
                          </p>
                          <p className="text-sm text-foreground bg-primary/5 p-3 rounded-lg border border-primary/10">
                            {risk.focus}
                          </p>
                        </div>

                        <div>
                          <Button variant="outline" size="sm" className="w-full text-xs h-8">
                            View Contributing Factors
                          </Button>
                          <div className="mt-2 text-xs text-muted-foreground pl-1">
                            {risk.factors.map((f) => `• ${f} `)}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        ))}

        {/* Bottom Disclaimer */}
        <p className="text-center text-xs text-muted-foreground pt-8 pb-4">
          © 2024 Zen Life AI. Not a medical device.
        </p>
      </div>
    </AppLayout>
  );
}
