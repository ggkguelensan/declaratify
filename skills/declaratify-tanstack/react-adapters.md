# React adapters

Use this file when TanStack appears in components or custom hooks.

## Allowed adapter work

React may call:

- `Route.useParams` / `Route.useSearch` / `useNavigate`;
- `useQuery(domainQO.detail(input))`;
- `useInfiniteQuery(domainQO.list(input))`;
- `useMutation(domainMO.action())`;
- a custom hook that only adapts route/query/model data to a view model.

## Not owned by React

React should not own cache key construction, reusable options contracts,
mutation invalidation policy, canonical navigation decisions, or app workflows
involving Effector/external systems. Route generic navigation to
`declaratify-navigation`, TanStack mechanics to its factories/routes, and
workflow to Effector models before polishing JSX.
