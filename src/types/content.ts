export type ContentStatus = "Rascunho" | "Em revisão" | "Publicado";

export type Protocolo = {
  id: string;
  titulo: string;
  categoriaClinica: string;
  resumo: string;
  conteudo: string;
  fonteReferencia: string;
  status: ContentStatus;
  ultimaAtualizacao: string;
  tags: string[];
};

export type ConcentracaoDisponivel = {
  label: string;
  concentracaoMcgMl: number;
};

export type Droga = {
  id: string;
  nome: string;
  indicacao: string;
  concentracoesDisponiveis: ConcentracaoDisponivel[];
  formulaObservacoes: string;
  contraindicacoes: string;
  fonte: string;
  status: ContentStatus;
};

export type AtlasEcgEntrada = {
  id: string;
  nomePadrao: string;
  categoria: string;
  checklistDiferencial: string[];
  condutaAssociada: string;
  fonte: string;
  status: ContentStatus;
};

export type Caso = {
  id: string;
  titulo: string;
  categoria: string;
  descricao: string;
  discussaoClinica: string;
  fonte: string;
  status: ContentStatus;
};
