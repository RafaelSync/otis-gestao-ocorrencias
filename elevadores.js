// Elevadores atendidos e regiões (usados no sistema e no cadastro)

const ELEVADORES = [
    { id: 1, codigo: "ELV-001", local: "Edifício Aurora",       regiao: "Zona Sul",   lat: -23.6100, lng: -46.6650 },
    { id: 2, codigo: "ELV-002", local: "Hospital Santa Clara",  regiao: "Centro",     lat: -23.5480, lng: -46.6380 },
    { id: 3, codigo: "ELV-003", local: "Shopping Paulista",     regiao: "Centro",     lat: -23.5610, lng: -46.6560 },
    { id: 4, codigo: "ELV-004", local: "Condomínio Bela Vista", regiao: "Zona Norte", lat: -23.4900, lng: -46.6250 },
    { id: 5, codigo: "ELV-005", local: "Torre Empresarial Sul", regiao: "Zona Sul",   lat: -23.6500, lng: -46.7050 },
    { id: 6, codigo: "ELV-006", local: "Residencial Ipê",       regiao: "Zona Leste", lat: -23.5400, lng: -46.4750 }
];

const REGIOES = ["Centro", "Zona Norte", "Zona Sul", "Zona Leste", "Zona Oeste"];

const POSICOES_REGIOES = {
    "Centro":     { lat: -23.5505, lng: -46.6333 },
    "Zona Norte": { lat: -23.4800, lng: -46.6300 },
    "Zona Sul":   { lat: -23.6500, lng: -46.6900 },
    "Zona Leste": { lat: -23.5400, lng: -46.4700 },
    "Zona Oeste": { lat: -23.5600, lng: -46.7300 }
};
