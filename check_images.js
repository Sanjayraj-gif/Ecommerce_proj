const MOCK_PRODUCTS = [
  { _id: '1', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop' },
  { _id: '2', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=2070&auto=format&fit=crop' },
  { _id: '3', image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=2070&auto=format&fit=crop' },
  { _id: '4', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1926&auto=format&fit=crop' },
  { _id: '5', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2070&auto=format&fit=crop' },
  { _id: '6', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop' },
  { _id: '7', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2069&auto=format&fit=crop' },
  { _id: '8', image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=2070&auto=format&fit=crop' },
  { _id: '9', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop' },
  { _id: '10', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2080&auto=format&fit=crop' },
  { _id: '11', image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=2073&auto=format&fit=crop' },
  { _id: '12', image: 'https://images.unsplash.com/photo-1612152605347-f9629b4c0dce?q=80&w=2070&auto=format&fit=crop' },
  { _id: '13', image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?q=80&w=2057&auto=format&fit=crop' },
  { _id: '14', image: 'https://images.unsplash.com/photo-1522771730841-f1f456dd514f?q=80&w=2070&auto=format&fit=crop' },
  { _id: '15', image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?q=80&w=1974&auto=format&fit=crop' },
  { _id: '16', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?q=80&w=2080&auto=format&fit=crop' },
  { _id: '17', image: 'https://images.unsplash.com/photo-1638096232746-81525a507a21?q=80&w=2070&auto=format&fit=crop' },
  { _id: '18', image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?q=80&w=2022&auto=format&fit=crop' },
  { _id: '19', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop' },
  { _id: '20', image: 'https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?q=80&w=1974&auto=format&fit=crop' },
  { _id: '21', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1974&auto=format&fit=crop' },
  { _id: '22', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=2015&auto=format&fit=crop' },
  { _id: '23', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2000&auto=format&fit=crop' },
  { _id: '24', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=2053&auto=format&fit=crop' },
  { _id: '25', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1974&auto=format&fit=crop' }
];

async function checkUrls() {
  for (const product of MOCK_PRODUCTS) {
    try {
      const res = await fetch(product.image, { method: 'HEAD' });
      if (!res.ok) {
        console.log(`Broken image: ID ${product._id} (${res.status})`);
      }
    } catch (e) {
      console.log(`Error checking ${product._id}: ${e.message}`);
    }
  }
  console.log('Done checking images.');
}
checkUrls();
