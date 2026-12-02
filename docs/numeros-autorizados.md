# Números autorizados (audiência, alcance, impressões, sessões)

Regra: só estes números podem aparecer no site (PT, ES, EN), com esta redação.
Qualquer número novo precisa de documento-fonte e aprovação do Ibson antes de entrar.

1. **1 bilhão de sessões em 2022 só no Bolavip Brasil.**
2. **Cerca de 100 bilhões de impressões em redes sociais em quase uma década** (audiências gerenciadas, não seguidores próprios).
3. **Duas operações digitais construídas e vendidas que alcançaram mais de 120 milhões de pessoas.**
4. **Futmarketing sempre como cofundada** (Ibson é cofundador; nunca "fundou" sozinho). ES: "cofundó/cofundador"; EN: "co-founded/co-founder".

Números de contexto mantidos por constarem do briefing do projeto (CLAUDE.md), aguardando confirmação do Ibson:
- "9 bi+ visualizações" do case TikTok no Brasil (home v3 e `cases.tiktok` em content*.ts).
- "1,5 mi+ pessoas na comunidade" da ProliferArte.

## Log de alterações (2026-12-02, branch feat/carrossel-linkedin-e-rotas)

| Arquivo | Antes | Depois | Origem do número antigo |
|---|---|---|---|
| src/data/home-v3.ts (PT/EN/ES, seção Números) | "+115 bi" impressões entre redes sociais e sites, somando 18 anos | "~100 bi" de impressões em redes sociais em quase uma década (audiências gerenciadas, não seguidores próprios) | 02e007f, 2026-10-30, Ibson Junior (sem documento-fonte) |
| src/data/home-v3.ts (Números) | "+1 bi" sessões em um ano no site do Bolavip Brasil, recorde da operação | "+1 bi" de sessões em 2022 só no Bolavip Brasil | redação ajustada ao autorizado (1) |
| src/data/home-v3.ts (Números) | "2" operações digitais construídas e vendidas | "2" operações digitais construídas e vendidas, que alcançaram mais de 120 milhões de pessoas | autorizado (3) |
| src/data/home-v3.ts (case WolfLife) | "+160 mi" seguidores, "+15 bi" impressões, "785 mi" alcance por mês | "+120 mi" pessoas alcançadas pelas duas operações construídas e vendidas; "2025" ano da venda | a7385cd, 2026-07-18 e f8c3f6d, 2026-07-05, Ibson Junior (sem fonte; CLAUDE.md citava outros valores) |
| src/data/home-v3.ts (case Futmarketing) | "879 mi" de impressões em junho de 2026 | "+1 bi" sessões em 2022 só no Bolavip Brasil | dfd49cd, 2026-10-29 (sem fonte; Ibson não reconhece) |
| src/data/home-v3.ts (case ProliferArte) | "30 mi+" de alcance por mês | "Desde 2008", 18 anos de comunidade | e1e7810, 2026-12-02 (sem fonte) |
| src/data/content.ts:~303 (e es/en) | "Nas redes sociais da operação esportiva houve meses acima de 1 bilhão de impressões. Só em junho de 2026 foram 879 milhões de impressões e 42 milhões de visualizações de vídeo em um único mês." | "Foram 1 bilhão de sessões em 2022 só no Bolavip Brasil. Em quase uma década, cerca de 100 bilhões de impressões em redes sociais (audiências gerenciadas, não seguidores próprios)." | dfd49cd, 2026-10-29 |
| src/components/home/curto.ts (PT/ES/EN, componente antigo fora de uso) | mesma frase do 879 mi / 42 mi | mesma frase nova acima | dfd49cd, 2026-10-29 |
| src/data/content*.ts `audienceArchitecture` (dados de componente antigo fora de uso) | "+115 Bi", "+12 Bi" engajamento, "+20 Bi" visualizações, "+200 Mi" seguidores, "1º lugar dezembro de 2024" | "~100 Bi" (autorizado 2), "+1 Bi" (1), "+120 Mi" (3), "18 anos" | 02e007f, b21e73b, f0a6301 (2026-07/10), sem fonte |
| src/data/content*.ts `cases.wolflife.provas` | "+160 Mi", "+15 Bi", "785 Mi" | "+120 Mi" pessoas alcançadas pelas duas operações | a7385cd, 2026-07-18 |

Futmarketing: conferido em PT/ES/EN, aparece sempre como cofundada ("cofundou", "cofundó", "co-founded"). Os "fundou/founded" restantes referem-se à WolfLife e à ProliferArte.
