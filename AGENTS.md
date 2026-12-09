<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- All pages read/write data only through `src/lib/mock-db.ts` (`db`, `useTable`); swap that module for real API calls when the backend is connected — keeps pages backend-agnostic.
- N8N webhook URLs live in the data layer (webhooks table) and are sent via `src/lib/webhooks.ts` — never hardcode URLs.
