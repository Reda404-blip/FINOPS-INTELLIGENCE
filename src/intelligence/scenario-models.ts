import type { Scenario, ScenarioInput, ScenarioResult, ScenarioType } from "@/types/scenarios"

type ScenarioComputation = {
  results: ScenarioResult[]
  notes: string[]
}

const toNumber = (value: ScenarioInput[string]): number | null => {
  if (typeof value === "number") return Number.isFinite(value) ? value : null
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : null
  }
  return null
}

const currency = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

const percent = (value: number) => `${value.toFixed(1)}%`

const varianceModel = (input: ScenarioInput): ScenarioComputation => {
  const plannedVolume = toNumber(input.plannedVolume)
  const plannedPrice = toNumber(input.plannedPrice)
  const actualVolume = toNumber(input.actualVolume)
  const actualPrice = toNumber(input.actualPrice)
  const unitCost = toNumber(input.unitCost)

  if ([plannedVolume, plannedPrice, actualVolume, actualPrice, unitCost].some((value) => value === null)) {
    return {
      results: [],
      notes: ["Provide planned/actual volume, price, and unit cost inputs to compute variance."],
    }
  }

  const plannedRevenue = plannedVolume! * plannedPrice!
  const actualRevenue = actualVolume! * actualPrice!
  const revenueVariance = actualRevenue - plannedRevenue
  const priceEffect = (actualPrice! - plannedPrice!) * actualVolume!
  const volumeEffect = (actualVolume! - plannedVolume!) * plannedPrice!
  const contributionVariance = actualRevenue - actualVolume! * unitCost! - (plannedRevenue - plannedVolume! * unitCost!)

  return {
    results: [
      {
        title: "Revenue variance",
        value: currency(revenueVariance),
        type: revenueVariance >= 0 ? "positive" : "negative",
        description: `${percent((revenueVariance / plannedRevenue) * 100)} vs plan`,
      },
      {
        title: "Price effect",
        value: currency(priceEffect),
        type: priceEffect >= 0 ? "positive" : "negative",
        description: "Impact from realized price changes.",
      },
      {
        title: "Volume effect",
        value: currency(volumeEffect),
        type: volumeEffect >= 0 ? "positive" : "negative",
        description: "Impact from volume movement.",
      },
      {
        title: "Contribution variance",
        value: currency(contributionVariance),
        type: contributionVariance >= 0 ? "positive" : "negative",
        description: "Margin impact after unit cost.",
      },
    ],
    notes: [],
  }
}

const optimizationModel = (input: ScenarioInput): ScenarioComputation => {
  const currentPrice = toNumber(input.currentPrice)
  const currentVolume = toNumber(input.currentVolume)
  const elasticity = toNumber(input.elasticity)
  const unitCost = toNumber(input.unitCost)
  const fixedCost = toNumber(input.fixedCost)

  if ([currentPrice, currentVolume, elasticity, unitCost, fixedCost].some((value) => value === null)) {
    return {
      results: [],
      notes: ["Provide price, volume, elasticity, unit cost, and fixed cost inputs to compute optimization."],
    }
  }

  const elasticityMagnitude = Math.abs(elasticity!)
  const hasElasticity = elasticityMagnitude > 1
  const recommendedPrice = hasElasticity
    ? unitCost! * (elasticityMagnitude / (elasticityMagnitude - 1))
    : currentPrice!

  const priceRatio = recommendedPrice / currentPrice!
  const projectedVolume = currentVolume! * Math.pow(priceRatio, elasticity!)
  const projectedRevenue = recommendedPrice * projectedVolume
  const projectedMargin = projectedRevenue - projectedVolume * unitCost! - fixedCost!
  const currentRevenue = currentPrice! * currentVolume!
  const currentMargin = currentRevenue - currentVolume! * unitCost! - fixedCost!

  return {
    results: [
      {
        title: "Recommended price",
        value: currency(recommendedPrice),
        type: recommendedPrice >= currentPrice! ? "neutral" : "positive",
        description: hasElasticity ? "Profit-optimizing price using elasticity." : "Elasticity too low; hold price.",
      },
      {
        title: "Projected volume",
        value: projectedVolume.toLocaleString("en-US", { maximumFractionDigits: 0 }),
        type: projectedVolume >= currentVolume! ? "positive" : "negative",
        description: "Demand response to price change.",
      },
      {
        title: "Projected margin",
        value: currency(projectedMargin),
        type: projectedMargin >= currentMargin ? "positive" : "negative",
        description: "Contribution after fixed costs.",
      },
    ],
    notes: [],
  }
}

const planningModel = (input: ScenarioInput): ScenarioComputation => {
  const currentRevenue = toNumber(input.currentRevenue)
  const averagePrice = toNumber(input.averagePrice)
  const growthRate = toNumber(input.growthRate)
  const grossMargin = toNumber(input.grossMargin)

  if ([currentRevenue, averagePrice, growthRate, grossMargin].some((value) => value === null)) {
    return {
      results: [],
      notes: ["Provide revenue, average price, growth rate, and gross margin inputs to compute planning outputs."],
    }
  }

  const projectedRevenue = currentRevenue! * (1 + growthRate!)
  const incrementalRevenue = projectedRevenue - currentRevenue!
  const projectedGrossProfit = projectedRevenue * grossMargin!
  const requiredVolume = projectedRevenue / averagePrice!

  return {
    results: [
      {
        title: "Projected revenue",
        value: currency(projectedRevenue),
        type: projectedRevenue >= currentRevenue! ? "positive" : "negative",
        description: `${percent(growthRate! * 100)} growth assumption.`,
      },
      {
        title: "Incremental revenue",
        value: currency(incrementalRevenue),
        type: incrementalRevenue >= 0 ? "positive" : "negative",
        description: "Lift over current baseline.",
      },
      {
        title: "Required volume",
        value: requiredVolume.toLocaleString("en-US", { maximumFractionDigits: 0 }),
        type: "neutral",
        description: "Units needed at current pricing.",
      },
      {
        title: "Projected gross profit",
        value: currency(projectedGrossProfit),
        type: projectedGrossProfit >= 0 ? "positive" : "negative",
        description: "Revenue multiplied by gross margin.",
      },
    ],
    notes: [],
  }
}

const modelMap: Record<ScenarioType, (input: ScenarioInput) => ScenarioComputation> = {
  variance: varianceModel,
  optimization: optimizationModel,
  planning: planningModel,
}

export const calculateScenarioResults = (scenario: Scenario, input: ScenarioInput): ScenarioComputation => {
  return modelMap[scenario.type]?.(input) ?? { results: [], notes: ["Scenario model is not configured."] }
}
