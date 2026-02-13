import React, { useState, useContext } from 'react';
import { Box, Button, Flex, Text, Modal } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../contexts/CartContext";
import CartItemComp from "./CartItem";
import PlaceOrderForm from "../PlaceOrder/PlaceOrderForm"; // Import the PlaceOrderForm component

const Cart: React.FC = () => {
  const { cart } = useContext(CartContext);
  const [opened, setOpened] = useState(false); // State to control the modal visibility
  const navigate = useNavigate(); 

  // Calculate the total price of the items in the cart
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  let rupee = new Intl.NumberFormat("ta-LK", {
    style: "currency",
    currency: "LKR",
  });

  return (
    <Flex
      direction={"column"}
      align={"center"}
      justify={"space-between"}
      h={"90vh"}
    >
      <Box>
        {cart.length === 0 && (
          <Text weight={600} size={"md"} mt={50} mb={50}>
            Cart is empty. Add some items to the cart.
          </Text>
        )}
        {cart.map((item) => (
          <CartItemComp key={item.id} item={item} />
        ))}

        {/* Show total price only if cart is not empty */}
        {cart.length > 0 && (
          <Text weight={600} size={"lg"} mt={20}>
            Total: {rupee.format(totalPrice)}
          </Text>
        )}
      </Box>

      {/* Checkout button */}
      {cart.length > 0 && (
        <>
          <Button fullWidth mt={20} onClick={() => setOpened(true)}>
            Checkout
          </Button>

          {/* Modal for PlaceOrderForm */}
          <Modal
            opened={opened}
            onClose={() => setOpened(false)}
            title="Place Your Order"
            size="lg"
            centered
          >
            <PlaceOrderForm cartTotal={totalPrice} /> {/* Pass cartTotal as a prop */}
          </Modal>
        </>
      )}
    </Flex>
  );
};

export default Cart;
