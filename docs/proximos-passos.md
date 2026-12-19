# Próximos passos do site (handoff)

O plano completo está em `cognita-labs-api/docs/proximos-passos.md`. Resumo do lado do Next:

1. **Decidir a hospedagem** para usar Server Actions (precisam de servidor Node; o GitHub Pages só serve arquivos estáticos). Recomendado: Next com `output: "standalone"` no Dokploy da VM, junto da API.
2. **Trocar `src/lib/api.ts` (fetch no navegador) por Server Actions** genéricas em `src/app/**/actions.ts`, com um cliente em `src/server/api.ts` (`server-only`), sessão em cookie `HttpOnly` e validação com `zod`.
3. **Páginas públicas como Server Components** lendo a API no servidor (`revalidateTag` ao publicar).
4. **Testes mínimos:** Vitest + Testing Library (componentes e actions com a API simulada) e Playwright no fluxo login → criar → publicar → ver no site.
5. Consultar a documentação atual do Next (Context7) antes de cada mudança.
