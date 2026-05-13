import { Especialidade } from "../types/especialidade";

export interface Medico {
  id: number;
  nome: string;
  crm: string;
  ativo: boolean;
  especialidade?: Especialidade;
}
