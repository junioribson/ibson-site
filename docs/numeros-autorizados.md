# Números autorizados (audiência, alcance, impressões, sessões)

Regra: só estes números podem aparecer no site (PT, ES, EN), com esta redação.
Qualquer número novo precisa de documento-fonte e aprovação do Ibson antes de entrar.

1. **1 bilhão de sessões em 2022 só no Bolavip Brasil.**
2. **125 bi+ de impressões e alcance em 18 anos** (agregado: 100 bi no futebol, Futmarketing e Futbol Sites, 10 bi na ProliferArte e 15 bi na WolfLife; audiências gerenciadas, não seguidores próprios). O recorte de "cerca de 100 bilhões em quase uma década" permanece só quando o texto trata exclusivamente do futebol.
2b. **WolfLife (números do site anterior, confirmados em 02/12/2026):** +15 Bi de impressões, +160 Mi de seguidores na rede, 785 Mi de alcance por mês, além de 2025 como ano da venda.
3. **Duas operações digitais construídas e vendidas que alcançaram mais de 120 milhões de pessoas.**
4. **Futmarketing sempre como cofundada** (Ibson é cofundador; nunca "fundou" sozinho). ES: "cofundó/cofundador"; EN: "co-founded/co-founder".

Confirmados pelo Ibson em 02/12/2026 (t622u):
5. **9 bi+ visualizações** no case TikTok no Brasil (a WolfLife apoiou o crescimento da plataforma com distribuição em comunidades).
6. **1,5 mi+ de seguidores** da ProliferArte (não "pessoas na comunidade": o número é de seguidores).
7. **10 bi+ de alcance em 18 anos** da ProliferArte. Conta conservadora autorizada pelo Ibson: piso de 600 milhões de alcance por ano (ano mais fraco) vezes 18 anos = 10,8 bi, arredondado para baixo a 10 bi+.



## Log de alterações (2026-12-02, confirmação t631u, branch feat/numeros-125bi)

| Arquivo | Antes | Depois | Origem |
|---|---|---|---|
| src/data/home-v3.ts (bloco Números, PT/EN/ES) | "~100 bi" de impressões em redes sociais em quase uma década | "125 bi+" de impressões e alcance em 18 anos (EN: 125B+; ES: 125 MM+). Mantidos o +1 bi de sessões em 2022 só no Bolavip Brasil, a ressalva de audiências gerenciadas e o +120 mi das duas operações vendidas neste bloco | Ibson, 02/12/2026 (t631u). Conta: 100 bi (futebol) + 10 bi (ProliferArte) + 15 bi (WolfLife) = 125 bi |
| src/data/home-v3.ts (case WolfLife, PT/EN/ES) | "+120 mi pessoas alcançadas pelas duas operações" e "2025" | Devolve os números do site anterior: "+15 Bi impressões", "+160 Mi seguidores na rede", "785 Mi alcance por mês", e "2025 venda da operação". O 9 bi+ do TikTok não muda | Ibson, 02/12/2026 (t631u); fonte visual: ibson-site-base-html (pt/en/es) |
| src/data/content.ts, .en, .es (featured / audienceArchitecture) | "~100 Bi" como número de destaque | "125 Bi+" de impressões e alcance em 18 anos, com a composição 100+10+15 na nota. O +120 Mi permanece nas métricas deste bloco (fora do case WolfLife) | mesma confirmação |
| src/data/content.ts, .en, .es (`cases.wolflife.provas`) | "+120 Mi" no case | mesmos quatro números do site anterior | mesma confirmação |
| Parágrafo do case Futmarketing (content*.ts e home/curto.ts) | "cerca de 100 bilhões em quase uma década" no recorte de futebol | mantido, porque trata só do futebol; o agregado de 125 bi+ aparece no bloco de números | decisão do briefing t631u |

## Log de alterações (2026-12-02, confirmação t622u, branch feat/proliferarte-numeros)

| Arquivo | Antes | Depois | Origem |
|---|---|---|---|
| src/data/home-v3.ts (case ProliferArte, PT/EN/ES) | "1,5 mi+" pessoas na comunidade; "Desde 2008", 18 anos de comunidade | "1,5 mi+ de seguidores"; "10 bi+ de alcance em 18 anos" (EN: 1.5M+ followers, 10B+ reach over 18 years; ES: 1,5 M+ de seguidores, 10 mil M+ de alcance en 18 años) | Ibson, 02/12/2026 (t622u). O 10 bi+ é o piso conservador: 600 mi/ano × 18 = 10,8 bi |
| src/data/content.ts, content.en.ts, content.es.ts (`cases.proliferarte.provas`, componente antigo fora da home) | "1,5 Mi+" pessoas na comunidade; "30 Mi+" alcance mensal; "1,5 Mi+" engajamento mensal; "12 Mi+" impactados por ano | "1,5 Mi+ de seguidores"; "10 Bi+ de alcance em 18 anos". Os três números mensais/anuais saíram por não terem fonte no recorte autorizado | Ibson, 02/12/2026 (t622u) |
| CLAUDE.md | "1,5 Mi+" sem especificar seguidores | "1,5 mi+ de seguidores, 10 bi+ de alcance em 18 anos" | mesma confirmação |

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
