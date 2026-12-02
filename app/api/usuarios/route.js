export async function POST(request) {
    const dados = await request.json();
    
    console.log("Metodo:", request.method);
    console.log("Content-Type:", request.headers.get("content-type"));
    
    console.log("Tipos dos campos recebidos:", {
        nome: typeof dados?.nome,
        email: typeof dados?.email,
        senha: typeof dados?.senha
    });
    
    return Response.json({
        mensagem: "Dados recebidos com sucesso!"
    }, {
        status: 200
    });

}