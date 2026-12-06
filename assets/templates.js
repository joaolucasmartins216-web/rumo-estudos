// Modelos de plano (conteúdos programáticos genéricos, escritos para o Rumo).
// Formato: { id, name, area, tag, subjects: { "Disciplina": ["Tópico", ["Tópico com subtópicos", ["sub 1","sub 2"]]] } }
window.RUMO_TEMPLATES = [
{
  id:'tribunais', name:'Tribunais — Técnico/Analista (base comum)', area:'Concursos', tag:'Popular',
  subjects:{
    'Língua Portuguesa':['Compreensão e interpretação de textos',['Ortografia e acentuação',['Novo acordo ortográfico','Acentuação gráfica','Uso do hífen']],'Classes de palavras','Concordância verbal e nominal','Regência verbal e nominal','Crase','Pontuação','Colocação pronominal','Coesão e coerência','Redação oficial'],
    'Direito Constitucional':['Princípios fundamentais',['Direitos e garantias fundamentais',['Direitos individuais e coletivos','Remédios constitucionais','Direitos sociais','Nacionalidade','Direitos políticos']],'Organização do Estado','Administração Pública na CF','Poder Legislativo','Processo legislativo','Poder Executivo','Poder Judiciário','Funções essenciais à Justiça','Controle de constitucionalidade'],
    'Direito Administrativo':['Princípios da Administração','Organização administrativa','Poderes administrativos','Atos administrativos',['Licitações (Lei 14.133/2021)',['Modalidades','Contratação direta','Fases do processo']],'Contratos administrativos','Agentes públicos','Improbidade administrativa','Responsabilidade civil do Estado','Processo administrativo (Lei 9.784/99)'],
    'Direito Processual Civil':['Normas fundamentais','Jurisdição e ação','Competência','Sujeitos do processo','Atos processuais','Tutela provisória','Procedimento comum','Sentença e coisa julgada','Recursos','Cumprimento de sentença'],
    'Raciocínio Lógico':['Proposições e conectivos','Tabela-verdade','Equivalências e negações','Argumentação lógica','Conjuntos','Análise combinatória','Probabilidade','Porcentagem e razão'],
    'Informática':['Sistemas operacionais','Editores de texto e planilhas','Redes e internet','Correio eletrônico','Segurança da informação','Computação em nuvem'],
    'Ética no Serviço Público':['Código de ética do servidor','Ética e moral','Conduta e deveres','Assédio moral e sexual']
  }
},
{
  id:'fiscal', name:'Área Fiscal — Auditor/Analista (base comum)', area:'Concursos', tag:'',
  subjects:{
    'Língua Portuguesa':['Interpretação de textos','Coesão e coerência','Sintaxe da oração e do período','Concordância','Regência e crase','Pontuação'],
    'Direito Tributário':['Sistema Tributário Nacional','Competência tributária','Limitações ao poder de tributar','Espécies tributárias','Obrigação tributária','Crédito tributário',['Suspensão, extinção e exclusão',['Suspensão','Extinção','Exclusão']],'Administração tributária'],
    'Contabilidade Geral':['Patrimônio e equação patrimonial','Plano de contas','Escrituração','Balanço patrimonial','DRE','DFC e DVA','Estoques','Ativo imobilizado'],
    'Auditoria':['Normas de auditoria','Planejamento','Evidência','Amostragem','Relatório do auditor'],
    'Direito Administrativo':['Princípios','Atos administrativos','Licitações e contratos','Agentes públicos','Responsabilidade do Estado'],
    'Matemática Financeira':['Juros simples','Juros compostos','Descontos','Taxas equivalentes','Amortização'],
    'Economia':['Microeconomia: oferta e demanda','Estruturas de mercado','Macroeconomia: PIB e agregados','Política monetária','Política fiscal']
  }
},
{
  id:'enem', name:'ENEM — Todas as áreas', area:'Vestibular', tag:'Popular',
  subjects:{
    'Linguagens':['Interpretação de texto','Gêneros textuais','Funções da linguagem','Figuras de linguagem','Variação linguística','Literatura brasileira','Artes','Língua estrangeira'],
    'Redação':['Estrutura dissertativo-argumentativa','Competências da correção','Repertório sociocultural','Proposta de intervenção'],
    'Matemática':['Razão, proporção e porcentagem','Funções',['Geometria plana',['Áreas','Semelhança','Triângulos']],'Geometria espacial','Estatística','Probabilidade','Análise combinatória','Progressões','Trigonometria'],
    'Ciências Humanas':['Brasil Colônia','Brasil Império','Brasil República','História Geral','Geografia física','Geopolítica','Urbanização','Filosofia','Sociologia'],
    'Biologia':['Citologia','Genética','Evolução','Ecologia','Fisiologia humana','Botânica'],
    'Química':['Estequiometria','Soluções','Termoquímica','Equilíbrio químico','Química orgânica','Eletroquímica'],
    'Física':['Cinemática','Dinâmica','Energia e trabalho','Termologia','Ondulatória','Eletricidade','Óptica']
  }
},
{
  id:'oab', name:'OAB — 1ª fase', area:'Exame de Ordem', tag:'',
  subjects:{
    'Ética Profissional':['Estatuto da Advocacia','Código de Ética','Honorários','Infrações e sanções'],
    'Direito Constitucional':['Direitos fundamentais','Organização do Estado','Organização dos Poderes','Controle de constitucionalidade'],
    'Direito Civil':['Parte geral','Obrigações','Contratos','Responsabilidade civil','Direitos reais','Família','Sucessões'],
    'Direito Processual Civil':['Normas fundamentais','Petição inicial','Tutela provisória','Recursos','Execução'],
    'Direito Penal':['Teoria do crime','Penas','Crimes contra a pessoa','Crimes contra o patrimônio'],
    'Direito Processual Penal':['Inquérito policial','Ação penal','Provas','Prisões','Recursos'],
    'Direito do Trabalho':['Contrato de trabalho','Jornada','Remuneração','Rescisão'],
    'Direito Administrativo':['Atos administrativos','Licitações','Agentes públicos','Improbidade']
  }
},
{
  id:'faculdade', name:'Faculdade — Semestre (modelo em branco)', area:'Universidade', tag:'',
  subjects:{'Disciplina 1':['Unidade 1','Unidade 2','Unidade 3'],'Disciplina 2':['Unidade 1','Unidade 2','Unidade 3'],'Disciplina 3':['Unidade 1','Unidade 2']}
},
{
  id:'residencia', name:'Residência Médica — Grandes áreas', area:'Residência', tag:'',
  subjects:{
    'Clínica Médica':['Cardiologia','Pneumologia','Endocrinologia','Nefrologia','Gastroenterologia','Infectologia'],
    'Cirurgia':['Trauma (ATLS)','Abdome agudo','Cirurgia do aparelho digestivo','Hérnias','Pré e pós-operatório'],
    'Pediatria':['Neonatologia','Crescimento e desenvolvimento','Imunizações','Doenças exantemáticas'],
    'Ginecologia e Obstetrícia':['Pré-natal','Parto','Sangramentos da gestação','Oncoginecologia'],
    'Medicina Preventiva':['SUS','Epidemiologia','Bioestatística','Vigilância em saúde']
  }
}
];
