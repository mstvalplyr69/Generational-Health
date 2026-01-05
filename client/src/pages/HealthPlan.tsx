import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Leaf, Dumbbell, Pill, CalendarCheck, CheckCircle2, Activity } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function HealthPlan() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground hover:bg-accent/80">AI Personalized</Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Your Vitality Plan</h1>
          <p className="text-xl text-muted-foreground">
            Recommendations tailored to your unique genetic profile and family history.
          </p>
        </div>

        <Tabs defaultValue="diet" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-muted/50 rounded-2xl mb-8">
            <TabsTrigger value="diet" className="rounded-xl py-3 text-base data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Leaf className="size-4 mr-2" /> Diet & Nutrition
            </TabsTrigger>
            <TabsTrigger value="vitamins" className="rounded-xl py-3 text-base data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Pill className="size-4 mr-2" /> Supplementation
            </TabsTrigger>
            <TabsTrigger value="exercise" className="rounded-xl py-3 text-base data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Dumbbell className="size-4 mr-2" /> Fitness Protocol
            </TabsTrigger>
          </TabsList>

          <TabsContent value="diet">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6">
              <Card className="border-green-100 bg-green-50/50 dark:bg-green-950/10 dark:border-green-900/50">
                <CardHeader>
                  <CardTitle className="text-green-800 dark:text-green-300">Genetic Focus: Sodium Sensitivity</CardTitle>
                  <CardDescription className="text-green-700/80 dark:text-green-400/80">
                    Your paternal line shows a history of hypertension. We recommend a modified DASH diet.
                  </CardDescription>
                </CardHeader>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                 {[
                   { title: "Include More", items: ["Leafy Greens (Spinach, Kale)", "Potassium-rich foods (Bananas)", "Whole Grains"], type: "positive" },
                   { title: "Limit Intake", items: ["Processed Meats", "High Sodium Canned Goods", "Excessive Caffeine"], type: "negative" }
                 ].map((section, idx) => (
                   <Card key={idx}>
                     <CardHeader>
                       <CardTitle className={section.type === "positive" ? "text-primary" : "text-rose-500"}>
                         {section.title}
                       </CardTitle>
                     </CardHeader>
                     <CardContent>
                       <ul className="space-y-3">
                         {section.items.map((item, i) => (
                           <li key={i} className="flex items-center gap-3">
                             <CheckCircle2 className={`size-5 ${section.type === "positive" ? "text-primary" : "text-rose-500"}`} />
                             <span className="font-medium">{item}</span>
                           </li>
                         ))}
                       </ul>
                     </CardContent>
                   </Card>
                 ))}
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="vitamins">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Daily Stack</CardTitle>
                  <CardDescription>Based on your age (28) and family risk factors.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "Vitamin D3 + K2", dose: "2000 IU", reason: "Bone density support (Maternal history)", time: "Morning" },
                    { name: "Omega-3 Fish Oil", dose: "1000 mg", reason: "Cardiovascular health (Paternal history)", time: "With Lunch" },
                    { name: "Magnesium Glycinate", dose: "400 mg", reason: "Muscle recovery & Sleep", time: "Before Bed" }
                  ].map((supp, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-full text-primary">
                          <Pill className="size-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">{supp.name}</h4>
                          <p className="text-sm text-muted-foreground">{supp.dose} • {supp.reason}</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{supp.time}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
          
           <TabsContent value="exercise">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-card to-accent/5 border-accent/20">
                   <CardHeader>
                     <CardTitle className="flex items-center gap-2">
                       <Activity className="size-5 text-accent" />
                       Zone 2 Cardio
                     </CardTitle>
                     <CardDescription>Priority: High</CardDescription>
                   </CardHeader>
                   <CardContent>
                     <p className="mb-4 text-sm text-muted-foreground">
                       Consistent low-intensity cardio builds mitochondrial efficiency, crucial given your family's metabolic history.
                     </p>
                     <div className="flex items-center justify-between text-sm font-medium">
                       <span>Target:</span>
                       <span>150 mins / week</span>
                     </div>
                     <Progress value={60} className="mt-2 h-2" />
                   </CardContent>
                </Card>

                <Card>
                   <CardHeader>
                     <CardTitle className="flex items-center gap-2">
                       <Dumbbell className="size-5 text-primary" />
                       Resistance Training
                     </CardTitle>
                     <CardDescription>Priority: Medium</CardDescription>
                   </CardHeader>
                   <CardContent>
                     <p className="mb-4 text-sm text-muted-foreground">
                       Focus on compound movements to maintain bone density and metabolic rate.
                     </p>
                     <div className="flex items-center justify-between text-sm font-medium">
                       <span>Target:</span>
                       <span>3 sessions / week</span>
                     </div>
                     <Progress value={33} className="mt-2 h-2" />
                   </CardContent>
                </Card>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
