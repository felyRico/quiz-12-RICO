import { useRouter } from 'next/router';
import { Table, Button } from 'antd';

const products = [
  { id: 1, name: 'Vintage Car', description: 'A classic vintage car in excellent condition.', image: 'https://tse2.mm.bing.net/th/id/OIP.b3N777Os1vleZ_bxFVoPCQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 2, name: 'Toilet Seat', description: 'A comfortable and stylish toilet seat.', image: 'https://www.cheapism.com/wp-content/uploads/2019/07/043018_best_of_craigslist_slide_8_fs.original.jpg' },
  { id: 3, name: 'Bike with Packaging', description: 'A bike complete with its original packaging.', image: 'https://thunderdungeon.com/wp-content/uploads/2024/08/unhinged-craigslist-ads-7-8-14-2024.jpg' },
];

export default function Products() {
  const router = useRouter();

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Action',
      key: 'action',
      render: (text, record) => (
        <Button
          type="primary"
          onClick={() => router.push(`/products/${record.id}`)}
        >
          View Details
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Product List</h1>
      <Table dataSource={products} columns={columns} rowKey="id" />
    </div>
  );
}
