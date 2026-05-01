export interface Consumo {
    idConsumo?: number;
    idMedidor: number;
    lecturaActual: number;
    periodo: string;
    metrosConsumidos?: number;
    valorTotal?: number;
}