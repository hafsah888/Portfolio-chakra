import { VStack, Heading, Box, Text } from '@chakra-ui/react';
import { experienceData } from '../data/experience';

export default function Experience() {
  return (
    <VStack gap={6} align="stretch">
      <Heading>Experience</Heading>

      {experienceData.map((item: any) => (
        <Box
          key={item.id}
          p={5}
          borderWidth="1px"
          borderRadius="md"
          bg="gray.800"
        >
          <Text fontWeight="bold" fontSize="lg">
            {item.title}
          </Text>
          <Text color="blue.300">{item.organization}</Text>
          <Text mt={2} color="gray.300">
            {item.description}
          </Text>
        </Box>
      ))}
    </VStack>
  );
}
