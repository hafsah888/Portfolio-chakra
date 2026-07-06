import {
  VStack,
  Heading,
  Input,
  Textarea,
  Button,
  Box,
} from '@chakra-ui/react';

export default function Contact() {
  return (
    <VStack gap={6} maxW="500px" mx="auto">
      <Heading>Contact Me</Heading>

      <Box w="100%">
        <Input placeholder="Your Name" />
      </Box>

      <Box w="100%">
        <Input type="email" placeholder="Your Email" />
      </Box>

      <Box w="100%">
        <Textarea placeholder="Your Message" />
      </Box>

      <Button colorScheme="blue" w="100%">
        Send Message
      </Button>
    </VStack>
  );
}
