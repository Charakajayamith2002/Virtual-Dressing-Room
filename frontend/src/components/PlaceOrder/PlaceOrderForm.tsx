import React, { useState } from 'react';
import { Box, Button, TextInput, Textarea, Grid, Flex, Text } from "@mantine/core";
import { showNotification } from "@mantine/notifications";

interface FormData {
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
}

interface PlaceOrderFormProps {
  cartTotal: number;
}

const PlaceOrderForm: React.FC<PlaceOrderFormProps> = ({ cartTotal }) => {
  const [formData, setFormData] = useState<FormData>({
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
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = () => {
    const newErrors: Partial<FormData> = {};
    const { fullName, email, address, city, state, zipCode, cardholderName, creditCardNumber, expirationDate, cvv } = formData;

    if (!fullName) newErrors.fullName = "Full Name is required";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Email Address is invalid";
    if (!address) newErrors.address = "Address is required";
    if (!city) newErrors.city = "City is required";
    if (!state) newErrors.state = "State is required";
    if (!zipCode) newErrors.zipCode = "Zip Code is required";
    if (!cardholderName) newErrors.cardholderName = "Cardholder's Name is required";
    if (!creditCardNumber || !/^\d{13,16}$/.test(creditCardNumber)) newErrors.creditCardNumber = "Credit Card Number must be between 13 and 16 digits";
    if (!expirationDate) newErrors.expirationDate = "Expiration Date is required";
    if (!cvv || cvv.length !== 3 || !/^\d{3}$/.test(cvv)) newErrors.cvv = "CVV must be exactly 3 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        const response = await fetch('http://localhost:3001/api/orders', { // Ensure URL is correct
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ...formData, totalAmount: cartTotal }),
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        
        const result = await response.json();
        
        showNotification({
          title: 'Success',
          message: 'Order placed successfully!',
          color: 'green',
        });
        
        // Optionally redirect to a new page or clear the form
      } catch (error) {
        showNotification({
          title: 'Error',
          message: `There was an error placing your order`,
          color: 'red',
        });
      }
    } else {
      showNotification({
        title: 'Validation Error',
        message: 'Please fill out all fields correctly.',
        color: 'red',
      });
    }
  };

  return (
    <Box p="md" style={{ maxWidth: 600 }}>
      <Text weight={600} size="lg" mb="sm">Cart Total: ${cartTotal.toFixed(2)}</Text>
      <Text weight={600} size="lg" mb="sm">Billing Address</Text>
      <form onSubmit={handleSubmit}>
        <TextInput
          label="Full Name"
          placeholder="Enter your full name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
        />
        <TextInput
          label="Email Address"
          placeholder="Enter your email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Textarea
          label="Address"
          placeholder="Enter your address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          error={errors.address}
        />
        <Grid>
          <Grid.Col span={4}>
            <TextInput
              label="City"
              placeholder="Enter your city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              error={errors.city}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label="State"
              placeholder="Enter your state"
              name="state"
              value={formData.state}
              onChange={handleChange}
              error={errors.state}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <TextInput
              label="Zip Code"
              placeholder="Enter your zip code"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              error={errors.zipCode}
            />
          </Grid.Col>
        </Grid>

        <Text weight={600} size="lg" mt="xl" mb="sm">Payment Details</Text>
        <TextInput
          label="Cardholder's Name"
          placeholder="Enter the name on the card"
          name="cardholderName"
          value={formData.cardholderName}
          onChange={handleChange}
          error={errors.cardholderName}
        />
        <TextInput
          label="Credit Card Number"
          placeholder="Enter your credit card number"
          type="text"
          name="creditCardNumber"
          value={formData.creditCardNumber}
          onChange={handleChange}
          error={errors.creditCardNumber}
        />
        <Grid>
          <Grid.Col span={6}>
            <TextInput
              label="Expiration Date (MM/YY)"
              placeholder="MM/YY"
              type="text"
              name="expirationDate"
              value={formData.expirationDate}
              onChange={handleChange}
              error={errors.expirationDate}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="CVV"
              placeholder="Enter the CVV"
              type="text"
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              error={errors.cvv}
            />
          </Grid.Col>
        </Grid>

        <Flex justify="center" mt="md">
          <Button type="submit" variant="filled" color="teal">
            Proceed To CheckOut 
          </Button>
        </Flex>
      </form>
    </Box>
  );
};

export default PlaceOrderForm;
