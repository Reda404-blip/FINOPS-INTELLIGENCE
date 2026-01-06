"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { ArrowLeft, Database, FileText, Keyboard } from "lucide-react"
import { AnalysisResultCard } from "@/components/scenarios/analysis-result-card"
import { ImportMethodCard } from "@/components/scenarios/import-method-card"
import { ScenarioDatasetSelector } from "@/components/scenarios/scenario-dataset-selector"
import { ScenarioFileImport } from "@/components/scenarios/scenario-file-import"
import { ScenarioInputForm } from "@/components/scenarios/scenario-input-form"
import { useScenarioData } from "@/hooks/useScenarioData"
import { calculateScenarioResults } from "@/intelligence/scenario-models"
import type { ScenarioInput } from "@/types/scenarios"

type InputMethod = "dataset" | "manual" | "file"

const methodDescriptions: Record<InputMethod, { title: string; description: string }> = {
  dataset: { title: "Reference dataset", description: "Use a baseline dataset for rapid modeling." },
  manual: { title: "Manual entry", description: "Enter assumptions for this scenario." },
  file: { title: "File import", description: "Upload a CSV or text file for analysis." },
}

export default function ScenarioDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { data: scenario, isLoading, error, source } = useScenarioData(params.id)
  const [inputMethod, setInputMethod] = useState<InputMethod>("dataset")
  const [inputData, setInputData] = useState<ScenarioInput>({})

  const { results, notes } = useMemo(() => {
    if (!scenario || Object.keys(inputData).length === 0) {
      return { results: [], notes: ["Select or enter inputs to compute scenario results."] }
    }
    return calculateScenarioResults(scenario, inputData)
  }, [scenario, inputData])

  if (isLoading) {
    return (
      <div className="container mx-auto py-6 space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (error || !scenario) {
    return (
      <div className="container mx-auto py-6">
        <Button variant="outline" size="icon" onClick={() => router.push("/scenarios")}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <Alert variant="destructive" className="mt-4">
          <AlertDescription>{error || "Scenario not found. Return to the scenario library."}</AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" onClick={() => router.push("/scenarios")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{scenario.title}</h1>
            <p className="text-sm text-muted-foreground">{scenario.description}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{scenario.type}</Badge>
          <Badge variant="outline">{scenario.complexity}</Badge>
          <Badge variant="outline">{source === "supabase" ? "Live" : "Baseline"} data</Badge>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Input data</CardTitle>
          <CardDescription>Select an input method to populate scenario assumptions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(["dataset", "manual", "file"] as InputMethod[]).map((method) => (
              <ImportMethodCard
                key={method}
                icon={
                  method === "dataset" ? (
                    <Database className="h-6 w-6 text-blue-500" />
                  ) : method === "manual" ? (
                    <Keyboard className="h-6 w-6 text-emerald-500" />
                  ) : (
                    <FileText className="h-6 w-6 text-amber-500" />
                  )
                }
                title={methodDescriptions[method].title}
                description={methodDescriptions[method].description}
                isSelected={inputMethod === method}
                onClick={() => setInputMethod(method)}
                testId={`scenario-input-${method}`}
              />
            ))}
          </div>

          {inputMethod === "dataset" && (
            <ScenarioDatasetSelector scenarioId={scenario.id} onDataSelected={setInputData} />
          )}
          {inputMethod === "manual" && <ScenarioInputForm fields={scenario.fields} onDataCaptured={setInputData} />}
          {inputMethod === "file" && (
            <ScenarioFileImport expectedFields={scenario.fields} onDataImported={setInputData} />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Scenario results</CardTitle>
          <CardDescription>Deterministic outputs based on the selected model inputs.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {notes.length > 0 && (
            <Alert>
              <AlertDescription>{notes.join(" ")}</AlertDescription>
            </Alert>
          )}

          {results.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {results.map((result) => (
                <AnalysisResultCard
                  key={result.title}
                  title={result.title}
                  value={result.value}
                  type={result.type}
                  description={result.description}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
