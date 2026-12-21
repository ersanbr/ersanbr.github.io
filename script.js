(() => {
  "use strict";

  const I18N = {
    pt: {
      "meta.title": "Ersan Rafael Holstein — Pesquisa em Ciências Contábeis, Setor Público e TIC",
      "skip": "Pular para o conteúdo principal",
      "nav.aria": "Navegação principal",
      "nav.about": "Sobre",
      "nav.research": "Pesquisa",
      "nav.publications": "Publicações",
      "nav.initiatives": "Iniciativas",
      "nav.career": "Trajetória",
      "nav.contact": "Contato",
      "controls.langGroup": "Selecionar idioma",
      "controls.themeToggle": "Alternar tema claro ou escuro",
      "controls.menuToggle": "Abrir menu de navegação",
      "hero.eyebrow": "Curitiba, PR — Brasil · UFPR",
      "hero.subtitle": "Mestrando em Ciências Contábeis (UFPR) · Pesquisa em Contabilidade Gerencial · Especialista MBA Controller (UFPR) · Analista de Sistemas e de Infraestrutura",
      "hero.lead": "Pesquisa aplicada na interseção entre Contabilidade Gerencial, Setor Público e Tecnologia da Informação e Comunicação — com foco em Sistemas de Mensuração de Desempenho, Teletrabalho e Gestão Orçamentária de TIC.",
      "hero.ctaPubs": "Ver Publicações",
      "hero.ctaInit": "Explorar Iniciativas",
      "hero.linksAria": "Perfis acadêmicos e profissionais",
      "hero.avatarAlt": "Foto de perfil de Ersan Rafael Holstein",
      "hero.cardLabel": "Área de Concentração",
      "hero.cardArea": "Contabilidade Gerencial e Controladoria",
      "hero.cardInst": "PPGCONT · Universidade Federal do Paraná",
      "links.lattes": "Currículo Lattes",
      "links.email": "E-mail",
      "stats.aria": "Indicadores de trajetória",
      "stats.pubs": "Publicações em Anais (2023–2026)",
      "stats.repos": "Repositórios Públicos (GitHub)",
      "stats.award": "Prêmio Melhor TCC (UFPR)",
      "stats.sinceValue": "Desde 2012",
      "stats.sinceLabel": "Atuação em TIC no Setor Público",
      "about.kicker": "Perfil Acadêmico e Profissional",
      "about.title": "Sobre",
      "about.bio1": "Pesquisador em Contabilidade Gerencial e mestrando em Ciências Contábeis pela Universidade Federal do Paraná (UFPR). Especialista (MBA Controller) pela UFPR (2025), graduado em Ciências Contábeis pela UFPR (2023) — premiado como Melhor Trabalho de Conclusão de Curso (TCC) do curso de Ciências Contábeis (ano-base 2023) — e graduado em Análise e Desenvolvimento de Sistemas pela Universidade Positivo (2017).",
      "about.bio2": "Atua como Técnico de Computação (Servidor Público) no Tribunal de Justiça desde 2012. Desenvolve pesquisas em Ciências Contábeis aplicadas ao Setor Público e à Contabilidade Gerencial, com foco em Sistemas de Mensuração de Desempenho, teletrabalho e Gestão Orçamentária em Tecnologia da Informação e Comunicação (TIC).",
      "about.keywordsTitle": "Palavras-chave de Pesquisa",
      "kw.1": "Contabilidade Gerencial",
      "kw.2": "Setor Público",
      "kw.3": "Sistemas de Mensuração de Desempenho",
      "kw.4": "Gestão Orçamentária em TIC",
      "kw.5": "Teletrabalho",
      "kw.6": "Ciências Contábeis",
      "award.badge": "Distinção Acadêmica · 2024",
      "award.title": "Melhor Trabalho de Conclusão de Curso (TCC) — Ciências Contábeis (UFPR)",
      "award.desc": "Concedido pela Universidade Federal do Paraná em 2024 (ano-base 2023) pelo estudo \"Influências dos Sistemas de Mensuração de Desempenho no Desempenho de Tarefas dos Funcionários em Teletrabalho: Análise do Papel do Suporte Técnico\", sob orientação da Profa. Edicreia Andrade dos Santos.",
      "award.meta": "Autores: CORDOVA, B. C.; COSTA, F. A.; HOLSTEIN, E. R. · Orientação: SANTOS, E. A.",
      "research.kicker": "Temas Investigados",
      "research.title": "Eixos de Pesquisa",
      "research.subtitle": "Agendas de investigação que conectam controle gerencial, gestão pública baseada em evidências e ciência de dados aplicada.",
      "research.p1Title": "Sistemas de Mensuração de Desempenho & Teletrabalho",
      "research.p1Desc": "Análise dos efeitos dos sistemas de mensuração no desempenho de tarefas, desempenho contextual e papel do suporte técnico em modalidades não presenciais e híbridas no setor público.",
      "research.p2Title": "Gestão Orçamentária e Governança de TIC no Setor Público",
      "research.p2Desc": "Planejamento estratégico de TIC, execução do Plano de Contratações de Soluções de TIC (PCSTIC), análise de viabilidade econômica e conformidade com a Lei nº 14.133/2021 e a Resolução CNJ nº 468/2022.",
      "research.p3Title": "Avaliação de Desempenho Institucional",
      "research.p3Desc": "Mensuração de resultados em fundações de amparo à pesquisa e organizações públicas mediante indicadores e proxies extraídos de relatórios institucionais longitudinais.",
      "research.p4Title": "Automação e Ciência de Dados Aplicada à Contabilidade",
      "research.p4Desc": "Desenvolvimento de scripts e ferramentas abertas em Python e Business Intelligence para extração de dados regulatórios (CVM) e prospecção estruturada de literatura científica.",
      "pubs.kicker": "Produção Bibliográfica",
      "pubs.title": "Publicações Recentes",
      "pubs.subtitle": "Trabalhos completos publicados em anais de congressos científicos nacionais e internacionais (2023–2026), sincronizados com o Currículo Lattes e o ORCID.",
      "pubs.yearFilterAria": "Filtrar por ano",
      "pubs.filterYear": "Ano:",
      "pubs.allYears": "Todas",
      "pubs.topicFilterAria": "Filtrar por tema",
      "pubs.filterTopic": "Tema:",
      "pubs.allTopics": "Todos os temas",
      "pubs.topicEval": "Avaliação de Desempenho",
      "pubs.topicBudget": "Orçamento & TIC",
      "pubs.topicTelework": "Mensuração & Teletrabalho",
      "pubs.searchPlaceholder": "Buscar por título, evento, coautor ou palavra-chave...",
      "pubs.searchAria": "Buscar publicações",
      "pubs.counterInitial": "Exibindo 7 de 7 publicações",
      "pubs.counterTemplate": "Exibindo {shown} de {total} publicações",
      "pubs.badgeProceedings": "Trabalho Completo em Anais",
      "pubs.accessPaper": "Acessar trabalho",
      "pubs.copyAbnt": "Copiar ABNT",
      "pubs.copyBibtex": "Copiar BibTeX",
      "pubs.copiedFeedback": "Copiado!",
      "pubs.empty": "Nenhuma publicação encontrada para os filtros selecionados.",
      "pubs.resetFilters": "Limpar filtros",
      "init.kicker": "Código Aberto & Trabalhos de Conclusão",
      "init.title": "Iniciativas & Pesquisas Aplicadas",
      "init.subtitle": "Ferramentas de código aberto para pesquisa contábil e automação institucional, além das monografias desenvolvidas na graduação e pós-graduação.",
      "init.ossTitle": "Projetos Open Source & Ferramentas (GitHub)",
      "init.viewAllRepos": "Ver todos no GitHub →",
      "init.p1Desc": "Ferramenta em Python para exportar dados de membros de comitês a partir do Formulário de Referência da Comissão de Valores Mobiliários (CVM), apoiando coletas empíricas em governança corporativa.",
      "init.p2Desc": "Script em Python desenvolvido para automatizar a extração de resumos e palavras-chave de artigos científicos, agilizando revisões sistemáticas e triagens bibliográficas.",
      "init.p3Desc": "Aplicação em Java para exportação estruturada em HTML de processos, andamentos e documentos cadastrados no sistema jurídico CPJ.",
      "init.p4Title": "Automação de Infraestrutura (Nginx & DNS IPv6)",
      "init.p4Desc": "Utilitários de operação: restaura_nginx (verificação de disponibilidade via fping/curl com reinicialização automatizada) e dynv6-powershell (atualização dinâmica de DNS IPv6).",
      "init.thesesTitle": "Monografias e Trabalhos de Conclusão (Pesquisas Aplicadas)",
      "init.t1Badge": "Especialização MBA Controller · UFPR (2024–2026)",
      "init.t1Advisor": "Orientação: Profa. Edicreia Andrade dos Santos",
      "init.t2Badge": "Graduação em Ciências Contábeis · UFPR (2023) · Melhor TCC",
      "init.t2Advisor": "Autores: CORDOVA, B. C.; COSTA, F. A.; HOLSTEIN, E. R. · Orientação: Profa. Edicreia Andrade dos Santos",
      "init.t3Badge": "Graduação em Análise e Desenv. de Sistemas · Univ. Positivo (2017)",
      "init.t3Advisor": "Orientação: Prof. Cleverson Avelino Ferreira",
      "career.kicker": "Formação & Experiência",
      "career.title": "Trajetória Acadêmica e Profissional",
      "career.eduTitle": "Formação Acadêmica",
      "career.edu1Period": "2025 – Atual",
      "career.edu1Role": "Mestrado em Contabilidade (em andamento)",
      "career.edu1Org": "Universidade Federal do Paraná (UFPR)",
      "career.edu1Detail": "Área: Contabilidade Gerencial e Controladoria · Orientadora: Edicreia Andrade dos Santos",
      "career.edu2Role": "Especialização — MBA Controller (360h)",
      "career.edu2Detail": "Conclusão oficial registrada no ORCID em 08/2025 (ciclo acadêmico 2024–2026 no Lattes).",
      "career.edu3Role": "Bacharelado em Ciências Contábeis",
      "career.edu3Detail": "Premiado como Melhor Trabalho de Conclusão de Curso (TCC) do ano-base 2023.",
      "career.edu4Role": "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      "career.edu4Detail": "TCC em Data Warehouse e Business Intelligence aplicado a micro, pequenas e médias empresas.",
      "career.workTitle": "Atuação Profissional",
      "career.workPeriod": "12/2012 – Atual · 35h/sem",
      "career.workRole": "Técnico de Computação (Servidor Público)",
      "career.workOrg": "Tribunal de Justiça · Curitiba, PR",
      "career.work1": "<strong>Governança e Orçamento de TIC:</strong> planejamento de contratações de soluções tecnológicas, análise de viabilidade técnica e econômica e conformidade normativa.",
      "career.work2": "<strong>Artefatos de Contratação Pública:</strong> elaboração, análise e revisão de ETP, Termos de Referência (TR), DOD, Mapas de Gerenciamento de Riscos, pesquisas de mercado e estimativas de custos.",
      "career.work3": "<strong>PCSTIC e Apoio à Decisão:</strong> planejamento, monitoramento e atualização do Plano de Contratações de Soluções de TIC, acompanhamento da execução orçamentária, indicadores e relatórios executivos.",
      "career.work4": "<strong>Normatização e Conformidade:</strong> desenvolvimento de normas internas, manuais e modelos documentais alinhados à Lei nº 14.133/2021 e à Resolução CNJ nº 468/2022, com assessoramento técnico às unidades.",
      "career.langTitle": "Idiomas",
      "career.langPt": "Português",
      "career.langPtLevel": "Nativo",
      "career.langEn": "Inglês",
      "career.langEnLevel": "Compreende, fala, lê e escreve razoavelmente",
      "career.langEs": "Espanhol",
      "career.langEsLevel": "Compreensão básica (pouco)",
      "contact.kicker": "Redes & Contato Acadêmico",
      "contact.title": "Contato e Perfis Oficiais",
      "contact.subtitle": "Para convites acadêmicos, coautorias, bancas, pareceres ou diálogo sobre pesquisas em Contabilidade e TIC no Setor Público.",
      "contact.emailLabel": "E-mail",
      "contact.lattesLabel": "Currículo Lattes",
      "footer.copy": "© 2026 Ersan Rafael Holstein · Curitiba, PR — Brasil",
      "footer.note": "Conteúdo baseado nos registros públicos do Currículo Lattes, ORCID e GitHub · Atualizado em dezembro de 2026.",
      "footer.backTop": "Voltar ao topo ↑",
      "toast.abnt": "Citação ABNT copiada para a área de transferência.",
      "toast.bibtex": "Referência BibTeX copiada para a área de transferência.",
      "toast.error": "Não foi possível copiar automaticamente."
    },
    en: {
      "meta.title": "Ersan Rafael Holstein — Accounting, Public Sector & ICT Research",
      "skip": "Skip to main content",
      "nav.aria": "Primary navigation",
      "nav.about": "About",
      "nav.research": "Research",
      "nav.publications": "Publications",
      "nav.initiatives": "Initiatives",
      "nav.career": "Background",
      "nav.contact": "Contact",
      "controls.langGroup": "Select language",
      "controls.themeToggle": "Toggle light or dark theme",
      "controls.menuToggle": "Open navigation menu",
      "hero.eyebrow": "Curitiba, PR — Brazil · UFPR",
      "hero.subtitle": "M.Sc. Candidate in Accounting (UFPR) · Management Accounting Research · MBA Controller (UFPR) · Systems and Infrastructure Analyst",
      "hero.lead": "Applied research at the intersection of Management Accounting, the Public Sector, and Information and Communication Technology — focusing on Performance Measurement Systems, telework, and ICT Budget Management.",
      "hero.ctaPubs": "View Publications",
      "hero.ctaInit": "Explore Initiatives",
      "hero.linksAria": "Academic and professional profiles",
      "hero.avatarAlt": "Profile photo of Ersan Rafael Holstein",
      "hero.cardLabel": "Research Concentration",
      "hero.cardArea": "Management Accounting & Controlling",
      "hero.cardInst": "PPGCONT · Federal University of Paraná",
      "links.lattes": "Lattes CV",
      "links.email": "Email",
      "stats.aria": "Career highlights",
      "stats.pubs": "Conference Papers (2023–2026)",
      "stats.repos": "Public Repositories (GitHub)",
      "stats.award": "Best Thesis Award (UFPR)",
      "stats.sinceValue": "Since 2012",
      "stats.sinceLabel": "Public Sector ICT Experience",
      "about.kicker": "Academic & Professional Profile",
      "about.title": "About",
      "about.bio1": "Management Accounting researcher and Master's candidate in Accounting at the Federal University of Paraná (UFPR), Brazil. Holds an MBA in Controlling (MBA Controller) from UFPR (2025), a B.A. in Accounting from UFPR (2023) — awarded Best Undergraduate Thesis in Accounting (2023) — and a degree in Systems Analysis and Development from Universidade Positivo (2017).",
      "about.bio2": "Public servant working as a Computer Technician at the Court of Justice since 2012. Research interests include Public Sector Accounting and Management Accounting, focusing on Performance Measurement Systems, telework, and Information and Communication Technology (ICT) Budget Management.",
      "about.keywordsTitle": "Research Keywords",
      "kw.1": "Management Accounting",
      "kw.2": "Public Sector",
      "kw.3": "Performance Measurement Systems",
      "kw.4": "ICT Budget Management",
      "kw.5": "Telework",
      "kw.6": "Accounting",
      "award.badge": "Academic Distinction · 2024",
      "award.title": "Best Undergraduate Thesis Award — Accounting (UFPR)",
      "award.desc": "Granted by the Federal University of Paraná in 2024 (2023 academic year) for the thesis \"Influências dos Sistemas de Mensuração de Desempenho no Desempenho de Tarefas dos Funcionários em Teletrabalho: Análise do Papel do Suporte Técnico\", supervised by Prof. Edicreia Andrade dos Santos.",
      "award.meta": "Authors: CORDOVA, B. C.; COSTA, F. A.; HOLSTEIN, E. R. · Advisor: SANTOS, E. A.",
      "research.kicker": "Research Focus",
      "research.title": "Research Pillars",
      "research.subtitle": "Research streams connecting management control, evidence-based public administration, and applied data science.",
      "research.p1Title": "Performance Measurement Systems & Telework",
      "research.p1Desc": "Empirical investigation of how performance measurement systems influence task performance, contextual performance, and technical support in remote and hybrid public-sector work arrangements.",
      "research.p2Title": "Public Sector ICT Budget Management & Governance",
      "research.p2Desc": "Strategic ICT planning, execution of ICT Procurement Plans (PCSTIC), technical and economic feasibility analysis, and regulatory compliance under Brazilian Law 14.133/2021 and CNJ Resolution 468/2022.",
      "research.p3Title": "Institutional Performance Evaluation",
      "research.p3Desc": "Measuring organizational outcomes in research funding foundations and public institutions using indicators and proxies extracted from longitudinal institutional reports.",
      "research.p4Title": "Automation & Data Science Applied to Accounting",
      "research.p4Desc": "Open-source Python and Business Intelligence tools for extracting regulatory corporate governance filings (CVM) and automating scientific literature metadata extraction.",
      "pubs.kicker": "Bibliographic Output",
      "pubs.title": "Recent Publications",
      "pubs.subtitle": "Full papers published in national and international conference proceedings (2023–2026), synchronized with Lattes CV and ORCID.",
      "pubs.yearFilterAria": "Filter by year",
      "pubs.filterYear": "Year:",
      "pubs.allYears": "All",
      "pubs.topicFilterAria": "Filter by topic",
      "pubs.filterTopic": "Topic:",
      "pubs.allTopics": "All topics",
      "pubs.topicEval": "Performance Evaluation",
      "pubs.topicBudget": "Budget & ICT",
      "pubs.topicTelework": "Measurement & Telework",
      "pubs.searchPlaceholder": "Search by title, conference, co-author, or keyword...",
      "pubs.searchAria": "Search publications",
      "pubs.counterInitial": "Showing 7 of 7 publications",
      "pubs.counterTemplate": "Showing {shown} of {total} publications",
      "pubs.badgeProceedings": "Full Conference Paper",
      "pubs.accessPaper": "View paper",
      "pubs.copyAbnt": "Copy ABNT",
      "pubs.copyBibtex": "Copy BibTeX",
      "pubs.copiedFeedback": "Copied!",
      "pubs.empty": "No publications match the selected filters.",
      "pubs.resetFilters": "Reset filters",
      "init.kicker": "Open Source & Theses",
      "init.title": "Initiatives & Applied Research",
      "init.subtitle": "Open-source tools built for accounting research and institutional automation, alongside undergraduate and graduate theses.",
      "init.ossTitle": "Open Source Projects & Tools (GitHub)",
      "init.viewAllRepos": "View all on GitHub →",
      "init.p1Desc": "Python tool to export committee member data from the Brazilian Securities and Exchange Commission (CVM) Reference Form, supporting empirical corporate governance research.",
      "init.p2Desc": "Python script designed to automate the extraction of abstracts and keywords from scientific papers, streamlining systematic literature reviews.",
      "init.p3Desc": "Java utility to export legal proceedings, case updates, and attached documents from the CPJ system into structured HTML.",
      "init.p4Title": "Infrastructure Automation (Nginx & IPv6 DNS)",
      "init.p4Desc": "Operational utilities: restaura_nginx (availability checks via fping/curl with automated restart) and dynv6-powershell (dynamic IPv6 DNS updater).",
      "init.thesesTitle": "Monographs & Theses (Applied Research)",
      "init.t1Badge": "MBA Controller Specialization · UFPR (2024–2026)",
      "init.t1Advisor": "Advisor: Prof. Edicreia Andrade dos Santos",
      "init.t2Badge": "B.A. in Accounting · UFPR (2023) · Best Thesis Award",
      "init.t2Advisor": "Authors: CORDOVA, B. C.; COSTA, F. A.; HOLSTEIN, E. R. · Advisor: Prof. Edicreia Andrade dos Santos",
      "init.t3Badge": "B.Tech. in Systems Analysis & Dev. · Positivo Univ. (2017)",
      "init.t3Advisor": "Advisor: Prof. Cleverson Avelino Ferreira",
      "career.kicker": "Education & Experience",
      "career.title": "Academic & Professional Background",
      "career.eduTitle": "Academic Education",
      "career.edu1Period": "2025 – Present",
      "career.edu1Role": "M.Sc. in Accounting (in progress)",
      "career.edu1Org": "Federal University of Paraná (UFPR)",
      "career.edu1Detail": "Track: Management Accounting & Controlling · Advisor: Edicreia Andrade dos Santos",
      "career.edu2Role": "Specialization — MBA Controller (360h)",
      "career.edu2Detail": "Official completion recorded on ORCID in 08/2025 (2024–2026 academic cycle on Lattes).",
      "career.edu3Role": "B.A. in Accounting",
      "career.edu3Detail": "Recipient of the Best Undergraduate Thesis Award (2023 academic year).",
      "career.edu4Role": "Degree in Systems Analysis and Development",
      "career.edu4Detail": "Capstone project on Data Warehousing and Business Intelligence for micro, small, and medium enterprises.",
      "career.workTitle": "Professional Experience",
      "career.workPeriod": "12/2012 – Present · 35h/week",
      "career.workRole": "Computer Technician (Public Servant)",
      "career.workOrg": "Court of Justice · Curitiba, Brazil",
      "career.work1": "<strong>ICT Governance & Budgeting:</strong> planning technology procurement, technical and economic feasibility analysis, and regulatory compliance.",
      "career.work2": "<strong>Public Procurement Artifacts:</strong> drafting, reviewing, and analyzing Preliminary Technical Studies (ETP), Terms of Reference (TR), Demand Officialization Documents (DOD), Risk Maps, market research, and cost estimates.",
      "career.work3": "<strong>PCSTIC & Decision Support:</strong> planning, monitoring, and updating the ICT Solutions Procurement Plan, budget execution tracking, KPIs, and executive reports.",
      "career.work4": "<strong>Standards & Compliance:</strong> developing internal policies, manuals, and templates aligned with Law 14.133/2021 and CNJ Resolution 468/2022, plus technical advisory to institutional units.",
      "career.langTitle": "Languages",
      "career.langPt": "Portuguese",
      "career.langPtLevel": "Native",
      "career.langEn": "English",
      "career.langEnLevel": "Intermediate (reading, listening, speaking, writing)",
      "career.langEs": "Spanish",
      "career.langEsLevel": "Basic comprehension",
      "contact.kicker": "Networks & Academic Contact",
      "contact.title": "Contact & Official Profiles",
      "contact.subtitle": "For academic invitations, co-authorships, thesis committees, peer reviews, or discussions on Public Sector Accounting and ICT.",
      "contact.emailLabel": "Email",
      "contact.lattesLabel": "Lattes CV",
      "footer.copy": "© 2026 Ersan Rafael Holstein · Curitiba, PR — Brazil",
      "footer.note": "Content sourced from public records on Lattes CV, ORCID, and GitHub · Updated December 2026.",
      "footer.backTop": "Back to top ↑",
      "toast.abnt": "ABNT citation copied to clipboard.",
      "toast.bibtex": "BibTeX entry copied to clipboard.",
      "toast.error": "Unable to copy automatically."
    }
  };

  const HTML_KEYS = new Set([
    "career.work1",
    "career.work2",
    "career.work3",
    "career.work4"
  ]);

  const CITATIONS = {
    "pub-1": {
      abnt: "SILVA, G. C. L.; HOLSTEIN, E. R.; SANTOS, E. A.; BERNETT, D. Avaliação de desempenho de uma fundação de amparo à pesquisa por meio de indicadores: evidências dos relatórios institucionais (2019-2024). In: CONGRESSO UFSC DE CONTROLADORIA E FINANÇAS, 16., 2026, Florianópolis. Anais [...]. Florianópolis: UFSC, 2026. ISSN 2179-8117.",
      bibtex: `@inproceedings{silva2026ufsc,
  author    = {Silva, G. C. L. and Holstein, E. R. and Santos, E. A. and Bernett, D.},
  title     = {Avaliação de desempenho de uma fundação de amparo à pesquisa por meio de indicadores: evidências dos relatórios institucionais (2019-2024)},
  booktitle = {16º Congresso UFSC de Controladoria e Finanças},
  year      = {2026},
  address   = {Florianópolis},
  issn      = {2179-8117},
  url       = {https://fepese-congressos.s3.amazonaws.com/16-congresso/app_3_events/ev_97/sub_2734/conf_113_own_16063_1777209369913hBdFYcv1Ialt.OAhtdwpwaheJBB.wWmioQgHGOEBDKFuRwJ978l40aAwZWzMvW0rbKhKKQnlDPrYTywUlG70BFAPBGoc9giHywSvJBUJxgnwjc3BgiSgWVggLF_4eitc3r_Mhg}
}`
    },
    "pub-2": {
      abnt: "SILVA, G. C. L.; HOLSTEIN, E. R.; SANTOS, E. A.; BERNETT, D. Avaliação de desempenho de uma Fundação de Amparo à Pesquisa por meio de indicadores: evidências dos relatórios institucionais (2019–2024). In: SEMINÁRIO ACADÊMICO EM CONTABILIDADE (SEAC), 31., 2026, Curitiba. Anais [...]. Curitiba: SEAC, 2026. ISSN 3086-8955.",
      bibtex: `@inproceedings{silva2026seac,
  author    = {Silva, G. C. L. and Holstein, E. R. and Santos, E. A. and Bernett, D.},
  title     = {Avaliação de desempenho de uma Fundação de Amparo à Pesquisa por meio de indicadores: evidências dos relatórios institucionais (2019–2024)},
  booktitle = {Anais do Seminário Acadêmico de Contabilidade (SEAC)},
  year      = {2026},
  address   = {Curitiba},
  issn      = {3086-8955},
  url       = {https://www.even3.com.br/anais/anais-seminario-estudos-avancados-contabilidade-seac/1674449-avaliacao-de-desempenho-de-uma-fundacao-de-amparo-a-pesquisa-por-meio-de-indicadores--evidencias-dos-relatorios-/}
}`
    },
    "pub-3": {
      abnt: "HOLSTEIN, E. R.; COSTA, F. A.; SANTOS, E. A. Gestão do Orçamento na Área de Tecnologia da Informação e Comunicação: Análise em um Órgão Público. In: SEMINÁRIOS EM ADMINISTRAÇÃO DA UNIVERSIDADE DE SÃO PAULO (SemeAd), 28., 2025, São Paulo. Anais [...]. São Paulo: USP, 2025. ISSN 2177-3866.",
      bibtex: `@inproceedings{holstein2025semead,
  author    = {Holstein, E. R. and Costa, F. A. and Santos, E. A.},
  title     = {Gestão do Orçamento na Área de Tecnologia da Informação e Comunicação: Análise em um Órgão Público},
  booktitle = {Anais do XXVIII SemeAd - Seminários em Administração da Universidade de São Paulo},
  year      = {2025},
  address   = {São Paulo},
  issn      = {2177-3866},
  url       = {https://login.semead.com.br/28semead/anais/resumo.php?cod_trabalho=1786}
}`
    },
    "pub-4": {
      abnt: "HOLSTEIN, E. R.; COSTA, F. A.; SANTOS, E. A. Planejamento Estratégico em TIC: Proposta de Intervenção para Melhoria da Gestão Orçamentária em Órgão do Judiciário. In: SEMANA DE ESTUDOS AVANÇADOS EM CONTABILIDADE (SEAC UFPR), 30., 2025, Curitiba. Anais [...]. Curitiba: SEAC, 2025. ISBN 978-65-272-2090-9.",
      bibtex: `@inproceedings{holstein2025seac,
  author    = {Holstein, E. R. and Costa, F. A. and Santos, E. A.},
  title     = {Planejamento Estratégico em TIC: Proposta de Intervenção para Melhoria da Gestão Orçamentária em Órgão do Judiciário},
  booktitle = {Anais do Seminário Acadêmico de Contabilidade (SEAC)},
  year      = {2025},
  address   = {Curitiba},
  isbn      = {9786527220909},
  url       = {https://www.even3.com.br/anais/anais-seac/1226107-planejamento-estrategico-em-tic--proposta-de-intervencao-para-melhoria-da-gestao-orcamentaria-em-orgao-do-judici/}
}`
    },
    "pub-5": {
      abnt: "CORDOVA, B. C.; COSTA, F. A.; HOLSTEIN, E. R.; SANTOS, E. A. Influências dos Sistemas de Mensuração de Desempenho no Desempenho de Tarefas dos Funcionários em Teletrabalho: Análise do Papel do Suporte Técnico. In: CONGRESSO USP DE INICIAÇÃO CIENTÍFICA EM CONTABILIDADE, 21., 2024, São Paulo. Anais [...]. São Paulo: USP, 2024. ISSN 2676-0061.",
      bibtex: `@inproceedings{cordova2024usp,
  author    = {Cordova, B. C. and Costa, F. A. and Holstein, E. R. and Santos, E. A.},
  title     = {Influências dos Sistemas de Mensuração de Desempenho no Desempenho de Tarefas dos Funcionários em Teletrabalho: Análise do Papel do Suporte Técnico},
  booktitle = {Anais do 21º Congresso USP de Iniciação Científica em Contabilidade},
  year      = {2024},
  address   = {São Paulo},
  issn      = {2676-0061}
}`
    },
    "pub-6": {
      abnt: "COSTA, F. A.; CORDOVA, B. C.; HOLSTEIN, E. R.; SANTOS, E. A.; SALLABERRY, J. D. O Desempenho Contextual de Indivíduos em Modalidades de Trabalho não Presencial são Influenciados pelo Sistema de Mensuração de Desempenho. In: CONGRESSO UNC DE CIÊNCIA E INOVAÇÃO, 1., 2024, Mafra. Anais [...]. Mafra: UNC, 2024. v. 1. ISBN 978-65-5493-015-4.",
      bibtex: `@inproceedings{costa2024unc,
  author    = {Costa, F. A. and Cordova, B. C. and Holstein, E. R. and Santos, E. A. and Sallaberry, J. D.},
  title     = {O Desempenho Contextual de Indivíduos em Modalidades de Trabalho não Presencial são Influenciados pelo Sistema de Mensuração de Desempenho},
  booktitle = {Anais do I Congresso UNC de Ciência e Inovação},
  year      = {2024},
  address   = {Mafra},
  volume    = {1},
  isbn      = {9786554930154},
  url       = {https://www.researchgate.net/publication/386245044_ANAIS_DO_I_CONGRESSO_UNC_DE_CIENCIA_E_INOVACAO#pf1e}
}`
    },
    "pub-7": {
      abnt: "COSTA, F. A.; CORDOVA, B. C.; HOLSTEIN, E. R.; SANTOS, E. A.; SALLABERRY, J. D. Influências do Sistema de Mensuração de Desempenho no Desempenho Contextual de Indivíduos em Teletrabalho. In: INTERNATIONAL CONFERENCE IN MANAGEMENT AND ACCOUNTING (ICMA), 5., 2023, Chapecó. Anais [...]. Chapecó: Even3, 2023. ISBN 978-65-272-0355-1.",
      bibtex: `@inproceedings{costa2023icma,
  author    = {Costa, F. A. and Cordova, B. C. and Holstein, E. R. and Santos, E. A. and Sallaberry, J. D.},
  title     = {Influências do Sistema de Mensuração de Desempenho no Desempenho Contextual de Indivíduos em Teletrabalho},
  booktitle = {V International Conference in Management and Accounting (ICMA)},
  year      = {2023},
  address   = {Chapecó},
  publisher = {Even3},
  isbn      = {9786527203551},
  url       = {https://eventos.unochapeco.edu.br/anais/icma-2023/713341-influencias-do-sistema-de-mensuracao-de-desempenho-no-desempenho-contextual-de-individuos-em-teletrabalho/}
}`
    }
  };

  let currentLang = "pt";
  let activeYear = "all";
  let activeTopic = "all";
  let toastTimer = null;

  const normalizeText = (str) =>
    (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "pt";
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang === "en" ? "en" : "pt-BR";
    document.title = dict["meta.title"];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        if (HTML_KEYS.has(key)) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (dict[key]) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (dict[key]) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isSelected = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    try {
      localStorage.setItem("lang", currentLang);
    } catch (e) {}

    filterPublications();
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    try {
      localStorage.setItem("theme", resolved);
    } catch (e) {}
  }

  function filterPublications() {
    const cards = Array.from(document.querySelectorAll(".pub-card"));
    const searchInput = document.getElementById("pub-search");
    const counter = document.getElementById("pub-counter");
    const emptyState = document.getElementById("pub-empty");

    const query = normalizeText(searchInput ? searchInput.value.trim() : "");
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesYear = activeYear === "all" || card.dataset.year === activeYear;
      const matchesTopic = activeTopic === "all" || card.dataset.topic === activeTopic;
      const cardText = normalizeText(card.textContent);
      const matchesQuery = !query || cardText.includes(query);

      const shouldShow = matchesYear && matchesTopic && matchesQuery;
      card.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    if (counter) {
      const template = I18N[currentLang]["pubs.counterTemplate"];
      counter.textContent = template
        .replace("{shown}", String(visibleCount))
        .replace("{total}", String(cards.length));
    }

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    if (!ok) throw new Error("Copy failed");
  }

  function setupAvatarFallback() {
    const img = document.getElementById("profile-avatar");
    const frame = document.getElementById("avatar-frame");
    if (!img || !frame) return;

    img.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.className = "avatar-fallback";
      fallback.setAttribute("aria-label", "EH");
      fallback.textContent = "EH";
      frame.replaceChildren(fallback);
    });
  }

  function setupNavigation() {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    if (menuToggle && navMenu) {
      const closeMenu = () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      };

      menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
          closeMenu();
          menuToggle.focus();
        }
      });
    }

    if ("IntersectionObserver" in window && navLinks.length > 0) {
      const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  function init() {
    setupAvatarFallback();
    setupNavigation();

    // Language switch
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang);
      });
    });

    // Theme switch
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    // Publication filters
    document.querySelectorAll("[data-filter-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeYear = btn.dataset.filterYear || "all";
        document.querySelectorAll("[data-filter-year]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        filterPublications();
      });
    });

    document.querySelectorAll("[data-filter-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTopic = btn.dataset.filterTopic || "all";
        document.querySelectorAll("[data-filter-topic]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        filterPublications();
      });
    });

    const searchInput = document.getElementById("pub-search");
    if (searchInput) {
      searchInput.addEventListener("input", filterPublications);
    }

    const resetBtn = document.getElementById("pub-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeYear = "all";
        activeTopic = "all";
        if (searchInput) searchInput.value = "";
        document.querySelectorAll("[data-filter-year]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.filterYear === "all");
        });
        document.querySelectorAll("[data-filter-topic]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.filterTopic === "all");
        });
        filterPublications();
      });
    }

    // Citation copy buttons
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const pubId = btn.dataset.pubId;
        const copyType = btn.dataset.copyType;
        const entry = CITATIONS[pubId];
        if (!entry || !entry[copyType]) return;

        try {
          await copyText(entry[copyType]);
          const originalKey = copyType === "abnt" ? "pubs.copyAbnt" : "pubs.copyBibtex";
          btn.textContent = I18N[currentLang]["pubs.copiedFeedback"];
          showToast(I18N[currentLang][copyType === "abnt" ? "toast.abnt" : "toast.bibtex"]);
          window.setTimeout(() => {
            btn.textContent = I18N[currentLang][originalKey];
          }, 1600);
        } catch (e) {
          showToast(I18N[currentLang]["toast.error"]);
        }
      });
    });

    // Restore saved language preference
    let savedLang = "pt";
    try {
      const stored = localStorage.getItem("lang");
      if (stored === "en" || stored === "pt") savedLang = stored;
    } catch (e) {}
    applyLanguage(savedLang);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
