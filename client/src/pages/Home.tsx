import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  HeartPulse, 
  TrendingUp, 
  Activity, 
  Dna, 
  ArrowRight, 
  AlertCircle,
  Leaf 
} from "lucide-react";
import heroImage from "@assets/generated_images/abstract_family_tree_dna_strand_visualization.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="mb-6 border-primary/20 text-primary bg-primary/5 px-4 py-1.5 text-sm font-medium rounded-full">
                Generational Health Intelligence
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 text-foreground">
                Your Health, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Rooted in Family.
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                Connect your records with generations of family history to unlock personalized insights for a longer, healthier life.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="h-14 px-8 text-lg rounded-xl shadow-lg shadow-primary/20">
                  Check My Vitality Score
                </Button>
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-xl bg-background/50 backdrop-blur-sm">
                  Connect Family Member
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-3xl -z-10" />
              <img 
                src={heroImage} 
                alt="DNA Visualization" 
                className="rounded-3xl shadow-2xl shadow-primary/10 border border-white/20 w-full object-cover aspect-4/3"
              />
              
              {/* Floating Cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white dark:bg-card p-4 rounded-2xl shadow-xl border border-border/50 max-w-[200px]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600">
                    <TrendingUp className="size-5" />
                  </div>
                  <div className="text-sm font-bold font-display">Longevity Boost</div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Vitamin D intake optimized based on maternal history.
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dashboard Grid */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-display font-bold mb-8 flex items-center gap-2">
          <Activity className="size-6 text-primary" />
          Today's Overview
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {/* Health Score Card */}
          <Card className="col-span-1 border-primary/10 shadow-lg shadow-primary/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-110" />
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Vitality Score
                <Badge className="bg-primary text-primary-foreground">Excellent</Badge>
              </CardTitle>
              <CardDescription>Based on genetic & lifestyle factors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 mb-4">
                <span className="text-6xl font-display font-bold text-foreground">92</span>
                <span className="text-muted-foreground mb-2">/ 100</span>
              </div>
              <Progress value={92} className="h-3 bg-primary/20" />
              <p className="mt-4 text-sm text-muted-foreground flex items-center gap-2">
                <TrendingUp className="size-4 text-green-500" />
                <span>Top 5% of your age group</span>
              </p>
            </CardContent>
          </Card>

          {/* Genetic Alert Card */}
          <Card className="col-span-1 md:col-span-2 border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dna className="size-5 text-secondary" />
                Family Health Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/50">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="size-5 text-amber-600 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-amber-900 dark:text-amber-100">Heart Health Alert</h4>
                      <p className="text-sm text-amber-800/80 dark:text-amber-200/70 mt-1">
                        Recent records from your paternal grandfather suggest increased sensitivity to sodium.
                      </p>
                      <Button variant="link" className="text-amber-700 p-0 h-auto mt-2 text-sm">
                        View Recommendation <ArrowRight className="size-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                 <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Suggested Actions</h4>
                 <ul className="space-y-3">
                    {[
                      { icon: HeartPulse, text: "Schedule Cardio Checkup", color: "text-rose-500 bg-rose-50 dark:bg-rose-950/30" },
                      { icon: Leaf, text: "Increase Magnesium intake", color: "text-green-500 bg-green-50 dark:bg-green-950/30" },
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group">
                         <div className={`p-2 rounded-md ${item.color} group-hover:scale-110 transition-transform`}>
                            <item.icon className="size-4" />
                         </div>
                         <span className="font-medium text-sm">{item.text}</span>
                         <ArrowRight className="size-4 ml-auto text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </li>
                    ))}
                 </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
