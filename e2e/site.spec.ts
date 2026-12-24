import { expect, test } from "@playwright/test"

test("página inicial e 404 do próprio site", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Traga a ideia")
  const resposta = await page.goto("/pagina-que-nao-existe/")
  expect(resposta?.status()).toBe(404)
  await expect(page.getByRole("heading", { level: 1 })).toContainText("não existe")
})

test("endereço que não existe responde 404 de verdade", async ({ request }) => {
  // Um loading.tsx acima destas páginas faria a resposta começar antes do notFound() e sair com 200.
  for (const caminho of ["/projetos/nao-existe/", "/novidades/nao-existe/", "/nao-existe/"]) {
    expect((await request.get(caminho)).status(), caminho).toBe(404)
  }
})

test("painel exige login", async ({ page }) => {
  await page.goto("/admin/")
  await expect(page).toHaveURL(/\/admin\/entrar\/$/)
})

test.describe("fluxo do editor", () => {
  test.skip(!process.env.E2E_EMAIL || !process.env.E2E_SENHA, "defina E2E_EMAIL e E2E_SENHA de um usuário de teste")

  test("entra, publica uma novidade, vê no site e apaga", async ({ page }) => {
    const titulo = `Teste automático ${Date.now()}`

    await page.goto("/admin/entrar/")
    await page.getByRole("button", { name: "Só o essencial" }).click()
    await page.getByLabel("E-mail").fill(process.env.E2E_EMAIL!)
    await page.getByLabel("Senha").fill(process.env.E2E_SENHA!)
    await page.getByRole("button", { name: "Entrar" }).click()
    await expect(page).toHaveURL(/\/admin\/$/, { timeout: 20_000 })

    // O cookie de sessão não pode ser lido por JavaScript.
    const sessao = (await page.context().cookies()).find((c) => c.name === "cognita_sessao")
    expect(sessao?.httpOnly).toBe(true)

    await page.getByRole("link", { name: "Novidades", exact: true }).click()
    await expect(page).toHaveURL(/\/admin\/novidades\/$/)
    await page.getByRole("button", { name: "Nova novidade" }).click()
    await page.getByLabel("Título").fill(titulo)
    await page.getByLabel("Texto").fill("Criado pelo teste ponta a ponta.")
    await page.getByRole("button", { name: "Salvar e publicar" }).click()
    await expect(page.getByText("Publicado no site.")).toBeVisible()

    await page.goto("/novidades/")
    await expect(page.getByRole("link", { name: titulo })).toBeVisible()

    await page.goto("/admin/novidades/")
    page.once("dialog", (d) => d.accept())
    const linha = page.getByRole("listitem").filter({ hasText: titulo })
    await linha.getByRole("button", { name: "Apagar" }).click()
    await expect(page.getByText("Post apagado.")).toBeVisible()
  })
})
