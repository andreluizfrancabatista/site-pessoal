// Dados gerados no momento do build
// version: muda a cada deploy e entra na URL do CSS/JS (?v=...).
// O Nginx manda o navegador guardar CSS/JS por 1 ano ("immutable");
// com a URL nova a cada deploy, o visitante sempre recebe a versão atual.
const now = new Date();

module.exports = {
    year: now.getFullYear(),
    version: now.getTime().toString(36)
};
