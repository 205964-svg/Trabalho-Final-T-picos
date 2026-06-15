const prisma = require("./src/lib/prisma");

async function main() {
  const usuarios = await prisma.usuario.findMany();

  console.log(usuarios);
}

main();