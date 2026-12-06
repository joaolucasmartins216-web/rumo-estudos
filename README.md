# Rumo — Plataforma de estudos

Organizador de estudos para concursos, vestibular, faculdade e residência. Roda direto no navegador, sem backend: os dados ficam no `localStorage`.

- **`index.html`** — página de apresentação (landing page)
- **`app.html`** — o aplicativo

## Funcionalidades

- **Home**: tempo de estudo, desempenho, progresso no edital, constância de 30 dias, planejamento do dia, revisões do dia, contagem para a prova, metas semanais, lembretes e gráficos.
- **Planos e modelos**: vários planos; modelos prontos (Tribunais, Área Fiscal, ENEM, OAB, Faculdade, Residência) ou plano personalizado colando o conteúdo programático.
- **Edital verticalizado**: tópicos e subtópicos, questões, último estudo e número de estudos por tópico.
- **Planejamento por ciclo**: sessões distribuídas por peso de cada disciplina; editar, reordenar, pular e replanejar.
- **Registro de estudo**: categoria, tempo, tópico, material, questões, páginas, videoaula, comentários e revisões programadas (1, 7, 30, 60 dias por padrão).
- **Cronômetro flutuante**: modo livre ou Pomodoro, que abre o registro já preenchido.
- **Revisões**: programadas, atrasadas, ignoradas e concluídas.
- **Histórico, Estatísticas e Simulados** com gráficos e filtros por período.
- **Biblioteca, Conquistas e Preferências** (tema claro/escuro, metas, categorias, backup em JSON, dados de exemplo).

## Como rodar

É um site estático. Abra com qualquer servidor local, por exemplo:

```bash
python -m http.server 8000
```

e acesse http://localhost:8000.
