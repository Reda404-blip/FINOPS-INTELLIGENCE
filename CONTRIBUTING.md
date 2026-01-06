# Contributing

Thank you for contributing to Financial Performance Suite. This project targets finance professionals and audit contexts, so clarity, determinism, and explainability are required in every change.

## Expectations

- Keep finance logic deterministic and auditable.
- Prefer explicit calculations over opaque helpers.
- Update documentation when behavior or assumptions change.
- Avoid introducing sample data that is not required for core workflows.

## Development setup

1. Install dependencies: `npm install`
2. Copy environment template: `cp .env.example .env.local`
3. (Optional) Configure Supabase for live data.
4. Run the app: `npm run dev`

## Pull request checklist

- [ ] Clearly describe the finance impact and any new assumptions.
- [ ] Add or update tests when logic changes (if applicable).
- [ ] Keep UI text professional and finance-focused.
- [ ] Verify `npm run lint` and `npm run build`.

## Reporting issues

Please include:

- Business context (budgeting, costing, variance, scenario modeling).
- Steps to reproduce.
- Expected vs. actual behavior.
- Screenshots or sample inputs when relevant.
