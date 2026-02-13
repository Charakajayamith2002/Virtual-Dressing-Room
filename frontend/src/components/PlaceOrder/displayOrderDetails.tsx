import React, { useEffect, useState } from 'react';
import {
  Table,
  Container,
  Text,
  Loader,
  Button,
  createStyles,
  Group,
  Modal,
  TextInput,
  NumberInput,
  Stack,
  Notification,
} from '@mantine/core';
import { useForm } from '@mantine/form';

interface Order {
  _id: number;
  fullName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  cardholderName: string;
  creditCardNumber: string;
  expirationDate: string;
  cvv: string;
  totalAmount: number;
}

const useStyles = createStyles((theme) => ({
  title: {
    fontSize: 32,
    fontWeight: 700,
    marginBottom: theme.spacing.md,
    color: theme.colors.blue[6],
    textAlign: 'center',
  },
  container: {
    marginRight: 'auto',
    marginLeft: '10%',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: theme.spacing.md,
  },
  tableHeader: {
    backgroundColor: theme.colors.blue[6],
    color: theme.white,
    fontWeight: 700,
  },
  tableRow: {
    '&:hover': {
      backgroundColor: theme.colors.blue[0],
    },
    height: '60px',
  },
  tableCell: {
    padding: theme.spacing.sm,
    textAlign: 'left',
  },
  tableCellWide: {
    width: '20%',
  },
  actionButtons: {
    display: 'flex',
    gap: theme.spacing.sm,
  },
}));

const OrdersTable: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [opened, setOpened] = useState<boolean>(false);
  const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState<boolean>(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [orderToDelete, setOrderToDelete] = useState<number | null>(null);
  const { classes } = useStyles();

  const form = useForm({
    initialValues: {
      fullName: '',
      email: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      cardholderName: '',
      creditCardNumber: '',
      expirationDate: '',
      cvv: '',
      totalAmount: 0,
    },
  });

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/orders');
        const data = await response.json();
        console.log("data",data);
        setOrders(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching orders:', error);
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleUpdate = (order: Order) => {
    setCurrentOrder(order);
    form.setValues({
      fullName: order.fullName,
      email: order.email,
      address: order.address,
      city: order.city,
      state: order.state,
      zipCode: order.zipCode,
      cardholderName: order.cardholderName,
      creditCardNumber: order.creditCardNumber,
      expirationDate: order.expirationDate,
      cvv: order.cvv,
      totalAmount: order.totalAmount,
    });
    setOpened(true);
  };

  const handleSubmit = async () => {
    console.log("current Order",currentOrder);
    if (currentOrder) {
      try {
        const response = await fetch(`http://localhost:3001/api/orders/${currentOrder._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form.values),
        });
        const data = await response.json();
        if (response.ok) {
          setOrders((prevOrders) =>
            prevOrders.map((order) =>
              order._id === currentOrder._id? { ...order, ...form.values } : order
            )
          );
          setNotification({ message: 'Save Successful', type: 'success' });
          setOpened(false);
        } else {
          setNotification({ message: 'Error updating order', type: 'error' });
        }
      } catch (error) {
        console.error('Error updating order:', error);
        setNotification({ message: 'Error updating order', type: 'error' });
      }
    }
  };

  const handleDelete = async (id: number) => {
    setOrderToDelete(id);
    setDeleteConfirmationOpen(true);
  };

  const confirmDelete = async () => {
    if (orderToDelete !== null) {
      try {
        const response = await fetch(`http://localhost:3001/api/orders/${orderToDelete}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          setOrders((prevOrders) => prevOrders.filter((order) => order._id !== orderToDelete));
          setNotification({ message: 'Order deleted successfully', type: 'success' });
        } else {
          setNotification({ message: 'Error deleting order', type: 'error' });
        }
      } catch (error) {
        console.error('Error deleting order:', error);
        setNotification({ message: 'Error deleting order', type: 'error' });
      }
      setDeleteConfirmationOpen(false);
    }
  };

  const cancelDelete = () => {
    setDeleteConfirmationOpen(false);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <Container className={classes.container}>
      <Text className={classes.title}>Order Details</Text>
      <Table className={classes.table} striped highlightOnHover>
        <thead>
          <tr className={classes.tableHeader}>
            <th className={classes.tableCellWide}>Full Name</th>
            <th className={classes.tableCellWide}>Email</th>
            <th className={classes.tableCellWide}>Address</th>
            <th className={classes.tableCellWide}>City</th>
            <th className={classes.tableCellWide}>State</th>
            <th className={classes.tableCellWide}>Zip Code</th>
            <th className={classes.tableCellWide}>Cardholder Name</th>
            <th className={classes.tableCellWide}>Credit Card Number</th>
            <th className={classes.tableCellWide}>Expiration Date</th>
            <th className={classes.tableCellWide}>CVV</th>
            <th>Total Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            
            <tr key={order._id} className={classes.tableRow}>
              <td className={classes.tableCell}>{order.fullName}</td>
              <td className={classes.tableCell}>{order.email}</td>
              <td className={classes.tableCell}>{order.address}</td>
              <td className={classes.tableCell}>{order.city}</td>
              <td className={classes.tableCell}>{order.state}</td>
              <td className={classes.tableCell}>{order.zipCode}</td>
              <td className={classes.tableCell}>{order.cardholderName}</td>
              <td className={classes.tableCell}>{order.creditCardNumber}</td>
              <td className={classes.tableCell}>{order.expirationDate}</td>
              <td className={classes.tableCell}>{order.cvv}</td>
              <td className={classes.tableCell}>${order.totalAmount.toFixed(2)}</td>
              <td className={classes.tableCell}>
          
                <Group spacing="xs" className={classes.actionButtons}>
                  <Button variant="outline" color="blue" onClick={() => handleUpdate(order)}>Update</Button>
                  <Button variant="outline" color="red" onClick={() => handleDelete(order._id)}>Delete</Button>
                </Group>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal opened={opened} onClose={() => setOpened(false)} title="Update Order">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack spacing="md">
            <TextInput label="Full Name" {...form.getInputProps('fullName')} />
            <TextInput label="Email" {...form.getInputProps('email')} />
            <TextInput label="Address" {...form.getInputProps('address')} />
            <TextInput label="City" {...form.getInputProps('city')} />
            <TextInput label="State" {...form.getInputProps('state')} />
            <TextInput label="Zip Code" {...form.getInputProps('zipCode')} />
            <TextInput label="Cardholder Name" {...form.getInputProps('cardholderName')} />
            <TextInput label="Credit Card Number" {...form.getInputProps('creditCardNumber')} />
            <TextInput label="Expiration Date" {...form.getInputProps('expirationDate')} />
            <TextInput label="CVV" {...form.getInputProps('cvv')} />
            <NumberInput label="Total Amount" {...form.getInputProps('totalAmount')} />
            <Button type="submit" color="blue">Save Changes</Button>
          </Stack>
        </form>
      </Modal>

      <Modal opened={deleteConfirmationOpen} onClose={cancelDelete} title="Confirm Deletion">
        <Text>Are you sure you want to delete this order?</Text>
        <Group position="right" mt="md">
          <Button variant="outline" onClick={cancelDelete}>Cancel</Button>
          <Button color="red" onClick={confirmDelete}>Delete</Button>
        </Group>
      </Modal>

      {notification && (
        <Notification color={notification.type} onClose={() => setNotification(null)}>
          {notification.message}
        </Notification>
      )}
    </Container>
  );
};

export default OrdersTable;
