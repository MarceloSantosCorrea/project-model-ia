import { PrismaClient } from './prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Exemplo: Listar todos os usuários.
  // Nota: A tabela 'User' correspondente ao modelo no schema.prisma
  // deve existir no banco de dados para que esta consulta funcione.
  const allUsers = await prisma.user.findMany();
  console.log('Todos os usuários:', allUsers);
}

main()
  .catch((e) => {
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });