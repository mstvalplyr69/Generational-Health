import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus, Link as LinkIcon, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

const generations = [
  {
    level: "Grandparents",
    members: [
      { id: 1, name: "Robert Chen", relation: "Paternal Grandfather", age: 82, status: "Connected", healthScore: 78, risks: ["Hypertension"] },
      { id: 2, name: "Eleanor Chen", relation: "Paternal Grandmother", age: 79, status: "Connected", healthScore: 85, risks: [] },
    ]
  },
  {
    level: "Parents",
    members: [
      { id: 3, name: "David Chen", relation: "Father", age: 54, status: "Connected", healthScore: 88, risks: ["Cholesterol"] },
      { id: 4, name: "Sarah Chen", relation: "Mother", age: 52, status: "Invite Sent", healthScore: null, risks: [] },
    ]
  },
  {
    level: "You & Siblings",
    members: [
      { id: 5, name: "Michael Chen", relation: "You", age: 28, status: "Active", healthScore: 92, risks: ["Low Vitamin D"] },
      { id: 6, name: "Jennifer Chen", relation: "Sister", age: 25, status: "Connected", healthScore: 94, risks: [] },
    ]
  }
];

export default function FamilyTree() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
          <div>
            <h1 className="text-4xl font-display font-bold mb-2">Family Network</h1>
            <p className="text-muted-foreground">Visualizing genetic links to predict future health.</p>
          </div>
          <Button size="lg" className="rounded-xl shadow-md">
            <Plus className="size-4 mr-2" />
            Add Family Member
          </Button>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />

          <div className="space-y-16">
            {generations.map((gen, genIndex) => (
              <div key={gen.level} className="relative">
                <div className="md:absolute left-1/2 -translate-x-1/2 -top-10 bg-background px-4 py-1 z-10 mb-6 md:mb-0">
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    {gen.level}
                  </span>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 md:gap-24">
                  {gen.members.map((member, i) => (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: genIndex * 0.2 + i * 0.1 }}
                    >
                      <Card className={`
                        border-2 hover:border-primary/50 transition-all duration-300 cursor-pointer group relative overflow-hidden
                        ${member.relation === "You" ? "border-primary bg-primary/5" : "border-border/50"}
                      `}>
                         {/* Connecting Lines for visuals (pseudo) */}
                        <div className="absolute top-1/2 -translate-y-1/2 w-8 h-px bg-border 
                          hidden md:block
                          ${i % 2 === 0 ? '-right-10' : '-left-10'}
                        " />

                        <CardContent className="p-5 flex items-start gap-4">
                          <Avatar className="size-14 border-2 border-background shadow-sm">
                            <AvatarImage src={`https://api.dicebear.com/7.x/notionists/svg?seed=${member.name}`} />
                            <AvatarFallback>{member.name[0]}</AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                              <h3 className="font-bold text-lg font-display">{member.name}</h3>
                              {member.healthScore && (
                                <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                  {member.healthScore}
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{member.relation} • {member.age} yrs</p>
                            
                            <div className="flex flex-wrap gap-2">
                              {member.status === "Connected" || member.status === "Active" ? (
                                <>
                                  <Badge variant="outline" className="text-xs border-primary/20 text-primary bg-primary/5">
                                    <LinkIcon className="size-3 mr-1" /> Linked
                                  </Badge>
                                  {member.risks.map(risk => (
                                    <Badge key={risk} variant="outline" className="text-xs border-amber-200 text-amber-700 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800">
                                      {risk}
                                    </Badge>
                                  ))}
                                </>
                              ) : (
                                <Badge variant="outline" className="text-xs border-dashed text-muted-foreground">
                                  Pending Invite
                                </Badge>
                              )}
                            </div>
                          </div>
                        </CardContent>
                        
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                          <Button variant="secondary" className="font-semibold">
                            View Health Profile
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
