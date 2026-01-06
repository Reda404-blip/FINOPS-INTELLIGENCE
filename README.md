# Financial Performance Suite

Financial Performance Suite is a finance-first workspace for budgeting, cost governance, accounting review, variance analysis, and scenario modeling. It is designed for auditability and clarity: every calculation is deterministic, explainable, and available without AI keys.

## The problem it solves

Finance teams often work across disconnected spreadsheets, ERPs, and planning tools. This project consolidates budgets, costs, and ledger activity into a single workflow so that variance signals and scenario decisions are easier to explain, review, and audit.

## Core modules

- **Finance Overview**: KPI rollups across budget, cost, and revenue data.
- **Budget Performance**: Portfolio tracking with execution pacing and allocation status.
- **Cost Structure**: Direct/indirect capture, standard cost benchmarks, and variance.
- **Accounting**: Ledger entry capture, journals, and analytical reporting.
- **Variance Analysis**: Planned vs. actual analysis with driver-level detail.
- **Scenario Modeling**: Deterministic models for variance, optimization, and planning.

## Deterministic intelligence (no AI required)

- **Baseline mode** ships with a built-in dataset so the application runs without external keys.
- **Scenario models** use explicit formulas (price/volume variance, elasticity-based optimization, planning growth).
- **Variance signals** are computed directly from plan vs. actual values.

No AI keys or third-party model credentials are required to run or understand the system.

## Screenshots

![Image 1](assets/screenshots/1.png)
![Image 2](assets/screenshots/2.png)
![Image 3](assets/screenshots/3.png)
![Image 4](assets/screenshots/4.png)
![Image 5](assets/screenshots/5.png)
![Image 6](assets/screenshots/6.png)
![Image 7](assets/screenshots/7.png)
![Image 8](assets/screenshots/8.png)
![Image 9](assets/screenshots/9.png)
![Image 10](assets/screenshots/10.png)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Optional: configure Supabase for live data.
   ```bash
   cp .env.example .env.local
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Live data (optional)

If you want live data instead of the baseline dataset:

- Create a Supabase project.
- Apply the schema in `supabase/schema.sql` (or migrations in `supabase/migrations/`).
- Set the values in `.env.local`.

## Project structure

```
src/
  app/                Next.js routes
  components/         UI modules by finance domain
  hooks/              Data + intelligence orchestration
  intelligence/       Deterministic scenario models
  lib/                Supabase access and baseline datasets
  types/              Finance and analytics types
supabase/             Schema and migrations
assets/               Screenshots and visual assets
```

## Who this is for

- Finance professors and students
- Audit professionals and risk teams
- FP&A, cost accounting, and finance operations teams
- Open-source contributors building finance tooling

## License

MIT. See `LICENSE`.
