const sqlite  = require("sqlite3")


const db = new sqlite.Database("./database/banco.db", (err)=>{
    if(err){
        console.log("Erro ao conectar ao banco", err.message)
    }else{
        console.log("Conexão bem sucedida!")
    }
})
//Tabela da Empresa
const empresa = `CREATE TABLE IF NOT EXISTS empresa(
    id INTEGER PRIMARY KEY,
    nome TEXT NOT NULL,
    cnpj TEXT,
    endereco TEXT,
    email TEXT,
    logo_url TEXT
);`
//Tabela de funcionarios
const funcionarios = `CREATE TABLE IF NOT EXISTS funcionarios(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    cargo TEXT,
    email TEXT,
    telefone TEXT
);`

//Tabela de clientes
const clientes = `CREATE TABLE IF NOT EXISTS clientes(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    rg_cpf TEXT UNIQUE,
    email TEXT UNIQUE,
    telefone TEXT UNIQUE,
    endereco TEXT
);`

//Tabela de produtos
const produtos = `CREATE TABLE IF NOT EXISTS produtos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nore TEXT NOT NULL,
    descricao TEXT,
    preco_custo REAL,
    preco_venda REAL,
    unidade TEXT,
    quantidade_estoque INTEGER

);`

//Tabelas de servicos
//Mao de obras e servicos prestado
const servicos = `CREATE TABLE IF NOT EXISTS servicos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    descricao TEXT,
    preco_fixo REAL

);`


//Tabelas Orçamentos
//Consultas e estimativas de custo
const orcamento = `CREATE TABLE IF NOT EXISTS orcamentos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER,
    data_criacao TEXT NOT NULL,
    escricao TEXT,
    valor_total REAL,
    FOREIGN KEY (client_id) REFERENCES clientes(id)

);`

//Tabela de itens do Orcamento
//Associa produtos e itens a um Orcamento
const orcamento_itens = `CREATE TABLE IF NOT EXISTS orcamentos_itens(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    orcamento_id INTEGER,
    produto_id INTEGER,
    servico_id INTEGER,
    preco_unitario REAL,
    FOREIGN KEY (orcamento_id) REFERENCES orcamentos(id)
    FOREIGN KEY (produto_id) REFERENCES produtos(id)
    FOREIGN KEY (servico_id) REFERENCES servicos(id)
);`



//Tabelas Ordem de servicos (OS)
//O Registro central de cada Reparo

const ordem_servicos = `CREATE TABLE IF NOT EXISTS ordens_servicos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL,
    responsavel_id INTEGER NOT NULL,
    data_abertura TEXT NOT NULL,
    data_fechamento TEXT,
    aparelho_tipo TEXT,
    aparelho_marca TEXT,
    parelho_modelo TEXT,
    problema_relatado TEXT,
    diagnostico_tecnico TEXT,
    status TEXT NOT NULL,
    valor_total REAL,
    FOREIGN KEY (client_id) REFERENCES clientes(id),
    FOREIGN KEY (responsavel_id) REFERENCES funcionarios(id)
);`


//Tabela de itens da ordem de Servicos
//Associa produtos e servicos a uma OS

const ordem_servico_itens = `CREATE TABLE IF NOT EXISTS ordens_servicos_itens(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    os_id INTEGER,
    produto_id INTEGER,
    servico_id INTEGER,
    quantidade INTEGER,
    preco_unitario REAL,
    FOREIGN KEY (os_id) REFERENCES ordens_servicos(id),
    FOREIGN KEY (produto_id) REFERENCES produtos(id),
    FOREIGN KEY (servico_id) REFERENCES servicos(id)

);`

async function execQueryParalelas(sql){
    try{
        const [res1, res2, res3, res4, res5, res6, res7, res8, res9] = await Promise.all([
            sql.run(empresa),
            sql.run(funcionarios),
            sql.run(clientes),
            sql.run(produtos),
            sql.run(servicos),
            sql.run(orcamento),
            sql.run(orcamento_itens),
            sql.run(ordem_servicos),
            sql.run(ordem_servico_itens)
        ]);

        console.log(`Resultado consulta 1:`, res1);
        console.log(`Resultado consulta 2:`, res2);
        console.log(`Resultado consulta 3:`, res3);
        console.log(`Resultado consulta 4:`, res4);
        console.log(`Resultado consulta 5:`, res5);
        console.log(`Resultado consulta 6:`, res6);
        console.log(`Resultado consulta 7:`, res7);
        console.log(`Resultado consulta 8:`, res8);
        console.log(`Resultado consulta 9:`, res9);
    }catch (error){
        console.log("Erro ao executar as queries: ", error)
    }
}

execQueryParalelas(db)

db.close();

module.exports = db;