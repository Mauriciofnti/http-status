export const statusHttp = [
  // 1xx: Informativo
  { 
    codigo: 100, 
    nome: "Continue", 
    categoria: "informativo", 
    descricao: "O servidor recebeu os cabeçalhos da requisição e o cliente deve continuar enviando o corpo da requisição.",
    exemplo: `// Cliente envia cabeçalhos primeiro
POST /upload HTTP/1.1
Content-Length: 1024

// Servidor responde com 100 Continue
HTTP/1.1 100 Continue

// Cliente então envia o corpo
[corpo da requisição de 1024 bytes]`,
    dica: "Útil para uploads grandes, permitindo que o servidor valide os cabeçalhos antes de receber o corpo."
  },
  { 
    codigo: 101, 
    nome: "Switching Protocols", 
    categoria: "informativo", 
    descricao: "O servidor está trocando os protocolos conforme solicitado pelo cliente.",
    exemplo: `// Cliente solicita mudança de protocolo
GET /chat HTTP/1.1
Host: exemplo.com
Upgrade: websocket
Connection: Upgrade

// Servidor aceita a mudança
HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade

[agora a comunicação muda para WebSocket]`,
    dica: "Usado principalmente para atualizar de HTTP para WebSocket ou HTTP/2."
  },
  { 
    codigo: 102, 
    nome: "Processing", 
    categoria: "informativo", 
    descricao: "O servidor recebeu e está processando a requisição, mas ainda não tem resposta disponível.",
    exemplo: `// Para requisições longas como WebDAV
PROPFIND /arquivos/grandes/ HTTP/1.1
Host: exemplo.com

// Servidor avisa que está processando
HTTP/1.1 102 Processing

// Depois de 30 segundos, resposta final
HTTP/1.1 207 Multi-Status
[resultado final da operação]`,
    dica: "Evita timeout em operações que levam mais de 30 segundos."
  },
  { 
    codigo: 103, 
    nome: "Early Hints", 
    categoria: "informativo", 
    descricao: "Usado para retornar alguns cabeçalhos de resposta antes do corpo final da resposta.",
    exemplo: `// Servidor envia hints antecipados
HTTP/1.1 103 Early Hints
Link: </css/style.css>; rel=preload
Link: </js/app.js>; rel=preload

// Depois envia a resposta final
HTTP/1.1 200 OK
Content-Type: text/html

<html>... conteúdo principal ...</html>`,
    dica: "Melhora performance permitindo o navegador carregar recursos críticos antes da resposta final."
  },
  
  // 2xx: Sucesso
  { 
    codigo: 200, 
    nome: "OK", 
    categoria: "sucesso", 
    descricao: "Requisição bem-sucedida. O significado do sucesso depende do método HTTP utilizado.",
    exemplo: `// GET bem-sucedido
GET /usuarios/123 HTTP/1.1
Host: api.exemplo.com

HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 123,
  "nome": "João Silva",
  "email": "joao@email.com"
}

// POST bem-sucedido
POST /usuarios HTTP/1.1
Content-Type: application/json

{"nome": "Maria", "email": "maria@email.com"}

HTTP/1.1 200 OK
{
  "id": 456,
  "mensagem": "Usuário criado"
}`,
    dica: "Status mais comum em APIs REST para GET, PUT e DELETE bem-sucedidos."
  },
  { 
    codigo: 201, 
    nome: "Created", 
    categoria: "sucesso", 
    descricao: "Requisição foi bem-sucedida e um novo recurso foi criado como resultado.",
    exemplo: `POST /api/usuarios HTTP/1.1
Content-Type: application/json

{
  "nome": "Ana Souza",
  "email": "ana@email.com"
}

HTTP/1.1 201 Created
Location: /api/usuarios/789
Content-Type: application/json

{
  "id": 789,
  "nome": "Ana Souza",
  "email": "ana@email.com",
  "criado_em": "2024-01-15T10:30:00Z"
}`,
    dica: "Sempre retorne o header Location com a URL do recurso criado."
  },
  { 
    codigo: 202, 
    nome: "Accepted", 
    categoria: "sucesso", 
    descricao: "Requisição foi recebida mas ainda não foi processada.",
    exemplo: `// Processamento assíncrono
POST /api/relatorios HTTP/1.1
Content-Type: application/json

{
  "tipo": "vendas",
  "periodo": "2024-01"
}

HTTP/1.1 202 Accepted
Location: /api/relatorios/status/abc123
Content-Type: application/json

{
  "mensagem": "Relatório solicitado com sucesso",
  "status_url": "/api/relatorios/status/abc123",
  "tempo_estimado": "5 minutos"
}

// Cliente pode consultar o status depois
GET /api/relatorios/status/abc123 HTTP/1.1

HTTP/1.1 200 OK
{
  "status": "processando",
  "progresso": "45%"
}`,
    dica: "Útil para operações longas que serão processadas em background."
  },
  { 
    codigo: 204, 
    nome: "No Content", 
    categoria: "sucesso", 
    descricao: "Requisição bem-sucedida, mas não há conteúdo para enviar no corpo da resposta.",
    exemplo: `// DELETE bem-sucedido
DELETE /api/usuarios/123 HTTP/1.1
Authorization: Bearer token123

HTTP/1.1 204 No Content

// (corpo vazio - sem conteúdo retornado)

// PUT para atualização sem retorno
PUT /api/config/email HTTP/1.1
Content-Type: application/json

{"email": "novo@email.com"}

HTTP/1.1 204 No Content
// Recurso atualizado, mas não retorna dados`,
    dica: "Muito usado em DELETE requests ou quando você não precisa retornar dados. O corpo da resposta deve estar vazio!"
  },
  { 
    codigo: 206, 
    nome: "Partial Content", 
    categoria: "sucesso", 
    descricao: "O servidor está entregando apenas parte do recurso devido a um cabeçalho Range.",
    exemplo: `// Cliente solicita apenas parte do arquivo
GET /videos/grande.mp4 HTTP/1.1
Host: exemplo.com
Range: bytes=0-1023

HTTP/1.1 206 Partial Content
Content-Range: bytes 0-1023/5000000
Content-Length: 1024
Content-Type: video/mp4

[primeiros 1024 bytes do vídeo]

// Cliente pode continuar baixando
GET /videos/grande.mp4 HTTP/1.1
Range: bytes=1024-2047

HTTP/1.1 206 Partial Content
Content-Range: bytes 1024-2047/5000000
[próximos 1024 bytes]`,
    dica: "Essencial para streaming de vídeo, download de arquivos grandes e retomada de downloads interrompidos."
  },
  
  // 3xx: Redirecionamento
  { 
    codigo: 301, 
    nome: "Moved Permanently", 
    categoria: "redirecionamento", 
    descricao: "O recurso solicitado foi movido permanentemente para uma nova URL.",
    exemplo: `// Requisição para URL antiga
GET /blog/artigo-antigo HTTP/1.1
Host: meusite.com

HTTP/1.1 301 Moved Permanently
Location: https://meusite.com/blog/artigo-novo
Cache-Control: max-age=31536000

// Próximas requisições vão direto para a nova URL
GET /blog/artigo-novo HTTP/1.1
Host: meusite.com

HTTP/1.1 200 OK
[conteúdo do artigo]`,
    dica: "Importante para SEO, pois transfere a autoridade da página antiga para a nova. Use ao mudar URLs permanentemente."
  },
  { 
    codigo: 302, 
    nome: "Found", 
    categoria: "redirecionamento", 
    descricao: "Redirecionamento temporário. O recurso está em outra URL temporariamente.",
    exemplo: `// Manutenção temporária
GET /checkout HTTP/1.1
Host: loja.com

HTTP/1.1 302 Found
Location: /manutencao
Cache-Control: no-cache

// Página temporária de manutenção
GET /manutencao HTTP/1.1

HTTP/1.1 200 OK
<html>Site em manutenção, volte em breve!</html>`,
    dica: "Use para redirecionamentos temporários como manutenção ou A/B testing. Não use para SEO."
  },
  { 
    codigo: 304, 
    nome: "Not Modified", 
    categoria: "redirecionamento", 
    descricao: "O recurso não foi modificado desde a última requisição.",
    exemplo: `// Primeira requisição
GET /imagens/logo.png HTTP/1.1
Host: site.com

HTTP/1.1 200 OK
ETag: "abc123"
Last-Modified: Mon, 01 Jan 2024 12:00:00 GMT
[imagem]

// Requisição seguinte com cache
GET /imagens/logo.png HTTP/1.1
Host: site.com
If-None-Match: "abc123"
If-Modified-Since: Mon, 01 Jan 2024 12:00:00 GMT

HTTP/1.1 304 Not Modified
// Sem corpo - cliente usa a versão em cache`,
    dica: "Economiza banda e tempo ao usar cache do navegador. Combine com ETag ou Last-Modified."
  },
  { 
    codigo: 307, 
    nome: "Temporary Redirect", 
    categoria: "redirecionamento", 
    descricao: "Redirecionamento temporário que mantém o método HTTP original.",
    exemplo: `// POST com redirecionamento
POST /api/pagamentos HTTP/1.1
Host: api.com
Content-Type: application/json

{"valor": 100, "metodo": "cartao"}

// Redireciona mantendo o método POST
HTTP/1.1 307 Temporary Redirect
Location: /api/pagamentos/v2
Cache-Control: no-cache

// Segunda requisição mantém POST
POST /api/pagamentos/v2 HTTP/1.1
[mesmo corpo da requisição]`,
    dica: "Diferente do 302, mantém o método HTTP original (POST continua POST). Use em APIs."
  },
  { 
    codigo: 308, 
    nome: "Permanent Redirect", 
    categoria: "redirecionamento", 
    descricao: "Redirecionamento permanente que mantém o método HTTP original.",
    exemplo: `// API movida permanentemente
POST /api/v1/usuarios HTTP/1.1

HTTP/1.1 308 Permanent Redirect
Location: https://api.com/api/v2/usuarios

// Todas as próximas requisições vão para v2
POST /api/v2/usuarios HTTP/1.1
[requisição mantém POST]`,
    dica: "Como o 301 mas mantém o método. Use quando a API mudar de URL permanentemente."
  },
  
  // 4xx: Erro do Cliente
  { 
    codigo: 400, 
    nome: "Bad Request", 
    categoria: "erro-cliente", 
    descricao: "O servidor não pôde entender a requisição devido a sintaxe inválida.",
    exemplo: `// JSON mal formatado
POST /api/usuarios HTTP/1.1
Content-Type: application/json

{"nome": "João", "email": "joão@email.com", "idade": }  // Erro de sintaxe

HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "erro": "invalid_json",
  "mensagem": "JSON inválido na posição 45",
  "detalhes": "Valor esperado para campo 'idade'"
}

// Campo obrigatório faltando
POST /api/usuarios HTTP/1.1
{
  "nome": "João"
  // email obrigatório faltando
}

HTTP/1.1 400 Bad Request
{
  "erro": "campo_obrigatorio",
  "campo": "email",
  "mensagem": "O campo 'email' é obrigatório"
}`,
    dica: "Sempre retorne uma mensagem clara explicando o que está errado na requisição."
  },
  { 
    codigo: 401, 
    nome: "Unauthorized", 
    categoria: "erro-cliente", 
    descricao: "A requisição não foi aplicada porque faltam credenciais de autenticação.",
    exemplo: `// Sem token de autenticação
GET /api/dados-sensiveis HTTP/1.1

HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="api"
Content-Type: application/json

{
  "erro": "nao_autenticado",
  "mensagem": "Token de autenticação não fornecido"
}

// Token inválido ou expirado
GET /api/dados-sensiveis HTTP/1.1
Authorization: Bearer token_expirado_123

HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="api", error="invalid_token"

{
  "erro": "token_invalido",
  "mensagem": "Token expirado ou inválido"
}`,
    dica: "Sempre retorne o header WWW-Authenticate indicando o método de autenticação."
  },
  { 
    codigo: 403, 
    nome: "Forbidden", 
    categoria: "erro-cliente", 
    descricao: "O cliente não tem permissão para acessar o recurso.",
    exemplo: `// Usuário autenticado mas sem permissão
GET /api/admin/usuarios HTTP/1.1
Authorization: Bearer token_usuario_comum

HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "erro": "permissao_negada",
  "mensagem": "Você não tem permissão para acessar este recurso",
  "necessario": "role_admin"
}

// Tentativa de acessar dados de outro usuário
GET /api/usuarios/999/email HTTP/1.1
Authorization: Bearer token_usuario_123

HTTP/1.1 403 Forbidden
{
  "erro": "acesso_negado",
  "mensagem": "Você só pode acessar seus próprios dados"
}`,
    dica: "Diferente do 401, aqui o usuário está autenticado mas não tem permissão."
  },
  { 
    codigo: 404, 
    nome: "Not Found", 
    categoria: "erro-cliente", 
    descricao: "O servidor não encontrou o recurso solicitado.",
    exemplo: `// Recurso não existe
GET /api/usuarios/99999 HTTP/1.1

HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "erro": "recurso_nao_encontrado",
  "mensagem": "Usuário com ID 99999 não existe",
  "recurso": "/api/usuarios/99999"
}

// Rota/endpoint inválido
GET /api/rota-que-nao-existe HTTP/1.1

HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "erro": "endpoint_invalido",
  "mensagem": "Endpoint /api/rota-que-nao-existe não encontrado"
}`,
    dica: "Nunca revele informações sensíveis no corpo da resposta de erro."
  },
  { 
    codigo: 405, 
    nome: "Method Not Allowed", 
    categoria: "erro-cliente", 
    descricao: "O método HTTP utilizado não é suportado pelo recurso.",
    exemplo: `// DELETE em recurso que não permite
DELETE /api/usuarios/123 HTTP/1.1

HTTP/1.1 405 Method Not Allowed
Allow: GET, PUT
Content-Type: application/json

{
  "erro": "metodo_nao_permitido",
  "mensagem": "DELETE não é permitido para este recurso",
  "metodos_permitidos": ["GET", "PUT"]
}

// POST em endpoint de consulta
POST /api/usuarios/123 HTTP/1.1

HTTP/1.1 405 Method Not Allowed
Allow: GET, PUT, DELETE

{
  "erro": "metodo_invalido",
  "mensagem": "Método POST não suportado para recurso específico"
}`,
    dica: "Sempre inclua o header 'Allow' listando os métodos HTTP permitidos."
  },
  { 
    codigo: 408, 
    nome: "Request Timeout", 
    categoria: "erro-cliente", 
    descricao: "O servidor expirou a requisição por inatividade.",
    exemplo: `// Cliente demorou muito para enviar dados
POST /api/upload HTTP/1.1
Content-Length: 10000000

// Cliente envia dados muito lentamente...
// Após 60 segundos sem receber dados

HTTP/1.1 408 Request Timeout
Content-Type: application/json

{
  "erro": "timeout",
  "mensagem": "A requisição excedeu o tempo limite de 60 segundos",
  "tempo_esperado": 60
}

// Cliente pode tentar novamente
POST /api/upload HTTP/1.1
Content-Length: 10000000
// Dessa vez envia dados mais rápido`,
    dica: "Configure timeouts adequados para cada tipo de operação. Uploads grandes precisam de mais tempo."
  },
  { 
    codigo: 409, 
    nome: "Conflict", 
    categoria: "erro-cliente", 
    descricao: "A requisição conflita com o estado atual do servidor.",
    exemplo: `// Tentativa de criar usuário com email já existente
POST /api/usuarios HTTP/1.1
{
  "email": "joao@email.com",
  "nome": "João"
}

HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "erro": "email_existente",
  "mensagem": "Já existe um usuário com o email 'joao@email.com'",
  "recurso_existente": "/api/usuarios/456"
}

// Edição com dados desatualizados (optimistic locking)
PUT /api/usuarios/123 HTTP/1.1
If-Match: "versao_antiga_123"

{
  "email": "novo@email.com"
}

HTTP/1.1 409 Conflict
{
  "erro": "dados_desatualizados",
  "mensagem": "O recurso foi modificado por outra requisição",
  "versao_atual": "versao_nova_456"
}`,
    dica: "Use quando há conflito de edição concorrente ou violação de regras de negócio."
  },
  { 
    codigo: 429, 
    nome: "Too Many Requests", 
    categoria: "erro-cliente", 
    descricao: "O usuário enviou muitas requisições em um determinado período.",
    exemplo: `// Cliente excedeu limite de requisições
GET /api/dados HTTP/1.1
// 101ª requisição no minuto (limite é 100/min)

HTTP/1.1 429 Too Many Requests
Retry-After: 60
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 60
Content-Type: application/json

{
  "erro": "limite_excedido",
  "mensagem": "Muitas requisições. Limite: 100 por minuto",
  "retry_after": 60,
  "limite": 100,
  "reset_em": 60
}

// Cliente deve esperar antes de tentar novamente
// Após 60 segundos...
GET /api/dados HTTP/1.1

HTTP/1.1 200 OK
X-RateLimit-Remaining: 99`,
    dica: "Implemente rate limiting para proteger sua API. Inclua headers informativos."
  },
  { 
    codigo: 451, 
    nome: "Unavailable For Legal Reasons", 
    categoria: "erro-cliente", 
    descricao: "O recurso está indisponível por razões legais.",
    exemplo: `// Conteúdo removido por questões legais
GET /artigos/conteudo-proibido HTTP/1.1

HTTP/1.1 451 Unavailable For Legal Reasons
Content-Type: application/json

{
  "erro": "legal_reasons",
  "mensagem": "Este conteúdo não está disponível devido a restrições legais",
  "motivo": "DMCA takedown notice #12345",
  "detalhes": "https://exemplo.com/legal/notice/12345"
}

// Acesso bloqueado por país/região
GET /servicos/europa HTTP/1.1

HTTP/1.1 451 Unavailable For Legal Reasons
{
  "erro": "restricao_geografica",
  "mensagem": "Este serviço não está disponível em sua região",
  "regiao": "BR",
  "requisito_legal": "GDPR"
}`,
    dica: "Use este status específico para conteúdo removido por ordem judicial ou DMCA."
  },
  
  // 5xx: Erro do Servidor
  { 
    codigo: 500, 
    nome: "Internal Server Error", 
    categoria: "erro-servidor", 
    descricao: "O servidor encontrou uma situação inesperada que o impede de atender à requisição.",
    exemplo: `// Erro no código do servidor
GET /api/usuarios HTTP/1.1

// Servidor tentou acessar banco de dados offline
HTTP/1.1 500 Internal Server Error
Content-Type: application/json

{
  "erro": "erro_interno",
  "mensagem": "Ocorreu um erro interno no servidor",
  "id_erro": "srv-2024-001",
  "status": "reportado"
}

// (Nunca mostre detalhes internos como stack trace em produção)
// Em desenvolvimento, pode-se mostrar mais detalhes:
/*
HTTP/1.1 500 Internal Server Error
{
  "erro": "database_connection_failed",
  "mensagem": "Não foi possível conectar ao banco de dados",
  "detalhes": "SQLSTATE[HY000] [2002] Connection refused",
  "stack": "..."
}
*/`,
    dica: "Nunca mostre detalhes de exceções ou stack traces para o cliente em produção. Logue internamente."
  },
  { 
    codigo: 502, 
    nome: "Bad Gateway", 
    categoria: "erro-servidor", 
    descricao: "O servidor, ao atuar como gateway, recebeu uma resposta inválida.",
    exemplo: `// Proxy recebe resposta inválida do servidor backend
[Cliente] -> [Gateway/Proxy] -> [Backend]

// Backend responde com erro inválido
GET /api/dados HTTP/1.1

HTTP/1.1 502 Bad Gateway
Content-Type: application/json

{
  "erro": "bad_gateway",
  "mensagem": "O servidor upstream retornou uma resposta inválida",
  "upstream": "http://backend-api:8080",
  "status": "upstream_unreachable"
}

// Backend demorou muito para responder
GET /api/lenta HTTP/1.1

// Após timeout do gateway
HTTP/1.1 502 Bad Gateway
{
  "erro": "gateway_timeout",
  "mensagem": "O servidor upstream não respondeu a tempo",
  "timeout": "30s"
}`,
    dica: "Comum em arquiteturas com proxies, load balancers e APIs gateways."
  },
  { 
    codigo: 503, 
    nome: "Service Unavailable", 
    categoria: "erro-servidor", 
    descricao: "O servidor não está pronto para lidar com a requisição.",
    exemplo: `// Servidor sobrecarregado
GET /api/recursos HTTP/1.1

// Servidor com muitos requests simultâneos
HTTP/1.1 503 Service Unavailable
Retry-After: 30
Content-Type: application/json

{
  "erro": "servico_indisponivel",
  "mensagem": "O serviço está temporariamente sobrecarregado",
  "retry_after": 30,
  "motivo": "alta_demanda"
}

// Manutenção programada
HTTP/1.1 503 Service Unavailable
Retry-After: 3600
Content-Type: application/json

{
  "erro": "manutencao_programada",
  "mensagem": "Manutenção programada das 02:00 às 03:00",
  "previsao_volta": "2024-01-15T03:00:00Z",
  "retry_after": 3600
}

// Cliente deve tentar novamente após o tempo especificado
// (após 30 segundos)
GET /api/recursos HTTP/1.1

HTTP/1.1 200 OK`,
    dica: "Use o header 'Retry-After' para informar quando o serviço estará disponível novamente."
  },
  { 
    codigo: 504, 
    nome: "Gateway Timeout", 
    categoria: "erro-servidor", 
    descricao: "O servidor, ao atuar como gateway, não recebeu uma resposta a tempo.",
    exemplo: `// Gateway espera resposta do backend
[Cliente] -> [Gateway] -> [Backend lento]

GET /api/relatorio-grande HTTP/1.1

// Backend está processando, mas demora > 60 segundos
// Gateway tem timeout de 60s

HTTP/1.1 504 Gateway Timeout
Content-Type: application/json

{
  "erro": "gateway_timeout",
  "mensagem": "O servidor upstream não respondeu dentro do prazo",
  "timeout_configurado": "60 segundos",
  "upstream": "http://backend-processamento:8080"
}

// Solução: implementar processamento assíncrono
POST /api/relatorio-grande HTTP/1.1

HTTP/1.1 202 Accepted
Location: /api/relatorio/status/abc123
// Melhor do que deixar o gateway expirar`,
    dica: "Para operações longas, use processamento assíncrono (202 Accepted) em vez de deixar o timeout acontecer."
  },
  { 
    codigo: 505, 
    nome: "HTTP Version Not Supported", 
    categoria: "erro-servidor", 
    descricao: "A versão HTTP utilizada não é suportada pelo servidor.",
    exemplo: `// Cliente usando HTTP/3.0 (versão não suportada)
GET / HTTP/3.0
Host: exemplo.com

HTTP/1.1 505 HTTP Version Not Supported
Content-Type: application/json

{
  "erro": "versao_nao_suportada",
  "mensagem": "Servidor suporta apenas HTTP/1.1 e HTTP/2.0",
  "versoes_suportadas": ["HTTP/1.1", "HTTP/2.0"],
  "versao_requisitada": "HTTP/3.0"
}

// Cliente deve tentar com versão suportada
GET / HTTP/2.0
Host: exemplo.com

HTTP/2.0 200 OK`,
    dica: "Cada vez mais raro pois servidores modernos suportam versões recentes."
  }
];

export const categorias = [
  { id: "todos", nome: "Todos os Status", cor: "#6c757d", bg: "bg-gray-500", border: "border-gray-500", text: "text-gray-500" },
  { id: "informativo", nome: "1xx - Informativo", cor: "#17a2b8", bg: "bg-cyan-500", border: "border-cyan-500", text: "text-cyan-600" },
  { id: "sucesso", nome: "2xx - Sucesso", cor: "#28a745", bg: "bg-green-500", border: "border-green-500", text: "text-green-600" },
  { id: "redirecionamento", nome: "3xx - Redirecionamento", cor: "#ffc107", bg: "bg-yellow-500", border: "border-yellow-500", text: "text-yellow-600" },
  { id: "erro-cliente", nome: "4xx - Erro do Cliente", cor: "#fd7e14", bg: "bg-orange-500", border: "border-orange-500", text: "text-orange-600" },
  { id: "erro-servidor", nome: "5xx - Erro do Servidor", cor: "#dc3545", bg: "bg-red-500", border: "border-red-500", text: "text-red-600" }
];

