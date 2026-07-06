import { VStack, Heading, Box, Text } from '@chakra-ui/react';
import { educationData } from '../data/education';

export default function Education() {
  return (
    <VStack gap={6} align="stretch">
      <Heading>Education</Heading>

      {educationData.map((item: any) => (
        <Box
          key={item.id}
          p={5}
          borderWidth="1px"
          borderRadius="md"
          bg="gray.800"
        >
          <Text fontWeight="bold" fontSize="lg">
            {item.degree}
          </Text>
          <Text color="white.400">{item.institute}</Text>
          <Text mt={2} color="gray.300">
            {item.year}
          </Text>
        </Box>
      ))}
    </VStack>
  );
}
