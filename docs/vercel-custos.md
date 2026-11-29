# Custos Vercel: regra obrigatória

Conteúdo resgatado do CLAUDE.md local (não commitado) em 2026-11-29, durante a migração para AGENTS.md. Preços de abril de 2026.

Desde 2024 o Vercel ativa **Turbo** ($0.126/min, 30 vCPU) como build machine default para todo projeto novo do plano Pro. Isso e overkill pra Next.js + TinaCMS e gerou fatura de $120+/mes em Abr/2026 com volume normal de deploys.

**Default obrigatorio para todos os projetos (atuais e futuros):**

- `buildMachineType: "standard"` (4 vCPU, **gratis** dentro da franquia Pro)
- `elasticConcurrencyEnabled: false` (on-demand OFF, builds enfileiram em vez de rodarem em paralelo pago)

Isso NAO e config do repo (nao vai pro `vercel.json`). E setting do Vercel, por projeto, via API ou dashboard.

## Aplicar em projeto novo (apos primeiro `vercel link` ou deploy)

```bash
python3 << 'PY'
import json, urllib.request
TOKEN = json.load(open('/Users/aadedavid/Library/Application Support/com.vercel.cli/auth.json'))['token']
TEAM_ID = 'aadedavid-gmailcoms-projects'
pid = json.load(open('.vercel/project.json'))['projectId']
body = json.dumps({'resourceConfig': {'buildMachineType': 'standard', 'elasticConcurrencyEnabled': False}}).encode()
r = urllib.request.Request(f'https://api.vercel.com/v9/projects/{pid}?teamId={TEAM_ID}',
    data=body, method='PATCH',
    headers={'Authorization': f'Bearer {TOKEN}', 'Content-Type': 'application/json'})
print(urllib.request.urlopen(r).read().decode()[:200])
PY
```

## Exceções justificadas (mudar para Elastic ou Enhanced)

Somente quando um build em Standard consistentemente passa de **8 min** e investigacao de cache/deps nao resolveu. Mesmo assim, Elastic ($0.0035 por CPU-min, auto-escala) e preferivel a Turbo.

## Outras praticas de reducao de custo

- **Ignored Build Step**: configurar no Project Settings → Git pra pular builds em commits so de docs (`*.md`, `.github/**`, `.gitignore`).
- **Preview usa `TINA_PUBLIC_IS_LOCAL=true`**: le conteudo do git em vez de MongoDB, reduz flakiness e invalidacoes de cache.
- **Evitar push direto em main**: trabalhar em branches + PRs reduz builds de producao a cada pequena mudanca.
- **Monitorar Build Diagnostics mensalmente** em Vercel → Observability. Build medio > 3 min e sinal vermelho.

## Tabela de custos (abril 2026)

| Machine | vCPU / RAM | Preço | Quando usar |
|---------|-----------|-------|-------------|
| Standard (on-demand off) | 4 / 8 GB | **$0** (franquia Pro) | **Default absoluto** |
| Standard (on-demand on) | 4 / 8 GB | $0.014/min | Equipe com PRs paralelos |
| Elastic | 4-30 / auto | $0.0035/CPU-min | Projetos grandes/variaveis |
| Enhanced | 8 / 16 GB | $0.03/min | Builds que estouram Standard |
| Turbo | 30 / 60 GB | $0.126/min | **Proibido salvo excecao documentada** |

