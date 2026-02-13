import {
  Button,
  Divider,
  Group,
  NumberInput,
  Paper,
  Text,
  Title,
} from "@mantine/core";
import { IconShoppingCartPlus } from "@tabler/icons-react";
import { useState, useContext } from "react";
import { CartContext } from "../../contexts/CartContext";

const Item = ({ itemData }: any) => {
  const { ActualPrice, Quantity, sellingPrice, title, description } = itemData;

  // States to track selected size, quantity to be added to cart, and available quantity
  const [activeSize, setActiveSize] = useState<number | null>(null);
  const [selectedQuantity, setSelectedQuantity] = useState(0);
  const [availableQuantity, setAvailableQuantity] = useState(Quantity);

  const { dispatch } = useContext(CartContext);

  const handleClick = (position: number) => {
    setActiveSize(position === activeSize ? null : position);
  };

  const handleAddToCart = () => {
    if (activeSize === null) {
      alert("Please select a size.");
      return;
    }

    if (selectedQuantity > 0 && selectedQuantity <= availableQuantity) {
      setAvailableQuantity(availableQuantity - selectedQuantity);

      dispatch({
        type: "ADD_TO_CART",
        payload: {
          id: Math.random().toString(36).substr(2, 9),
          image: "URL_OF_THE_PRODUCT_IMAGE",
          name: `${title} - Size ${["S", "M", "L", "XL"][activeSize]}`,
          price: sellingPrice,
          quantity: selectedQuantity,
        },
      });

      setSelectedQuantity(0);
      alert(`Added ${selectedQuantity} item(s) to the cart!`);
    } else {
      alert("Please select a valid quantity.");
    }
  };

  return (
    <Paper withBorder mr={30} mt={10} p={30}>
      <Title order={2}>Product Name: {title}</Title>
      <Text mt={10} color="dimmed">
        Description: {description}
      </Text>
      <Text mt={10} color="dimmed">
        Selling Price: {sellingPrice}
      </Text>
      <Text mt={10} color="dimmed">
        Actual Price: {ActualPrice}
      </Text>

      <Text mt={10} color="dimmed">
        Available Quantity: {availableQuantity}
      </Text>

      <Divider my="sm" mt={40} mb={10} />

      <Group spacing={"xl"} mb={20} mt={20}>
        <Text weight={"bold"}>Size</Text>
        {["S", "M", "L", "XL"].map((size, index) => (
          <Button
            key={index}
            variant={activeSize === index ? "filled" : "default"}
            color="dark"
            onClick={() => handleClick(index)}
          >
            {size}
          </Button>
        ))}
      </Group>

      <Group spacing={"xl"} mb={30} mt={30}>
        <NumberInput
          min={0}
          max={availableQuantity}
          value={selectedQuantity}
          onChange={(value) => setSelectedQuantity(value || 0)}
          hideControls
        />
        <Button
          leftIcon={<IconShoppingCartPlus />}
          color="red"
          onClick={handleAddToCart}
        >
          ADD TO CART
        </Button>
      </Group>
    </Paper>
  );
};

export default Item;
