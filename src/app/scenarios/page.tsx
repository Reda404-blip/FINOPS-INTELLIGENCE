"use client"

import Link from "next/link"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnalysisResultCard } from "@/components/scenarios/analysis-result-card"
import { CreateScenarioForm } from "@/components/scenarios/create-scenario-form"
import { useScenarioManager } from "@/hooks/useScenarioManager"
import { ArrowRight, BookOpen, PlusCircle } from "lucide-react"

const formatValue = (value: number, format: "currency" | "percent" | "number") => {
  if (format === "currency") {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
  }
  if (format === "percent") {
    return `${(value * 100).toFixed(1)}%`
  }
  return value.toLocaleString("en-US")
}

export default function ScenarioModelingPage() {
  const { data: scenarios, kpis, isLoading, error, source } = useScenarioManager()

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Scenario Modeling</h1>
        <p className="text-muted-foreground">
          Deterministic models for variance, optimization, and planning exercises with clear assumptions.
        </p>
        <p className="text-xs text-muted-foreground">Data source: {source === "supabase" ? "Live" : "Baseline"}</p>
      </div>

      {error && (
        <Alert>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {kpis.map((kpi) => (
          <AnalysisResultCard
            key={kpi.id}
            title={kpi.label}
            value={formatValue(kpi.value, kpi.format)}
            type={kpi.status === "risk" ? "negative" : kpi.status === "warning" ? "neutral" : "positive"}
            description={source === "baseline" ? "Baseline mode" : "Live data"}
          />
        ))}
      </div>

      <Tabs defaultValue="library">
        <TabsList className="mb-4">
          <TabsTrigger value="library">
            <BookOpen className="h-4 w-4 mr-2" />
            Scenario library
          </TabsTrigger>
          <TabsTrigger value="create">
            <PlusCircle className="h-4 w-4 mr-2" />
            Create scenario
          </TabsTrigger>
        </TabsList>

        <TabsContent value="library" className="space-y-4">
          {isLoading && <div className="text-sm text-muted-foreground">Loading scenarios...</div>}

          {!isLoading && scenarios.length === 0 && (
            <Alert>
              <AlertDescription>No scenarios available. Create one to get started.</AlertDescription>
            </Alert>
          )}

          {!isLoading && scenarios.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {scenarios.map((scenario) => (
                <Card key={scenario.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between gap-2">
                      <span>{scenario.title}</span>
                      <Badge variant="outline">{scenario.type}</Badge>
                    </CardTitle>
                    <CardDescription>{scenario.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center justify-between">
                      <span>Complexity</span>
                      <Badge variant="outline">{scenario.complexity}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Input fields</span>
                      <span>{scenario.fields.length}</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/scenarios/${scenario.id}`}>
                        Review scenario
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="create">
          <CreateScenarioForm />
        </TabsContent>
      </Tabs>
    </div>
  )
}
