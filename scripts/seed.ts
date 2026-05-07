import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const categories = [
    { name: '스낵', children: ['과자류', '견과류', '젤리/캔디'] },
    { name: '음료', children: ['탄산음료', '에너지음료', '건강음료'] },
    { name: '생수', children: [] },
    { name: '간편식', children: ['컵라면', '즉석밥'] },
    { name: '신선식품', children: ['샐러드', '과일'] },
    { name: '원두커피', children: ['원두', '드립백'] },
    { name: '비품', children: ['위생용품', '사무용품'] },
  ];

  let sortOrder = 0;
  for (const cat of categories) {
    const parent = await prisma.category.create({
      data: { name: cat.name, sortOrder: sortOrder++ },
    });

    let childOrder = 0;
    for (const child of cat.children) {
      await prisma.category.create({
        data: { name: child, parentId: parent.id, sortOrder: childOrder++ },
      });
    }
  }

  console.log('Seed 완료');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
