"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import type { ScenarioInput } from "@/types/scenarios"
import { baselineScenarioDatasets } from "@/lib/baseline-data"

interface ScenarioDatasetSelectorProps {
  scenarioId: string
  onDataSelected: (data: ScenarioInput) => void
}

export function ScenarioDatasetSelector({ scenarioId, onDataSelected }: ScenarioDatasetSelectorProps) {
  const [selectedDataset, setSelectedDataset] = useState<string | null>(null)
  const [isApplied, setIsApplied] = useState(false)

  const datasets = baselineScenarioDatasets[scenarioId] || {}
  const datasetNames = Object.keys(datasets)

  const handleSelectDataset = (datasetName: string) => {
    setSelectedDataset(datasetName)
    setIsApplied(false)
  }

  const handleApply = () => {
    if (selectedDataset && datasets[selectedDataset]) {
      onDataSelected(datasets[selectedDataset])
      setIsApplied(true)
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {datasetNames.length > 0 ? (
          datasetNames.map((datasetName) => (
            <Card
              key={datasetName}
              className={`cursor-pointer transition-all ${
                selectedDataset === datasetName ? "border-blue-500 ring-2 ring-blue-200" : "hover:border-gray-300"
              }`}
              onClick={() => handleSelectDataset(datasetName)}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{datasetName}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 text-sm">
                  {Object.entries(datasets[datasetName] || {}).map(([key, value]) => (
                    <li key={key} className="flex justify-between">
                      <span className="text-gray-600">{key}:</span>
                      <span className="font-medium">{value}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="col-span-2">
            <CardContent className="py-6 text-center text-gray-500">
              No reference datasets are available for this scenario.
            </CardContent>
          </Card>
        )}
      </div>

      {selectedDataset && (
        <div className="flex justify-end space-x-2">
          <Button onClick={handleApply} disabled={isApplied} className="w-full">
            {isApplied ? (
              <>
                <Check className="h-4 w-4 mr-1" />
                Dataset applied
              </>
            ) : (
              "Use dataset"
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
