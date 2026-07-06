import { Box, HStack, Text, chakra } from '@chakra-ui/react';
import { NavLink } from 'react-router-dom';

const ChakraNavLink = chakra(NavLink);

export default function Navbar() {
  return (
    <Box bg="gray.800" px={6} py={4} position="sticky"
  top="0"
  zIndex="1000">
      <HStack justify="space-between">
        <Text color="white" fontSize="lg" fontWeight="bold">
          My Portfolio
        </Text>

        <HStack gap={6}>
          <ChakraNavLink to="/" color="white">
            Home
          </ChakraNavLink>
          <ChakraNavLink to="/education" color="white">
            Education
          </ChakraNavLink>
          <ChakraNavLink to="/experience" color="white">
            Experience
          </ChakraNavLink>
          <ChakraNavLink to="/contact" color="white">
            Contact
          </ChakraNavLink>
        </HStack>
      </HStack>
    </Box>
  );
}

