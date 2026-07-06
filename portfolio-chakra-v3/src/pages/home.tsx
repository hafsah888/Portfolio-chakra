import { VStack, Heading, Text, Box } from '@chakra-ui/react';

export default function Home() {
  return (
      
    <Box
      bg="#0f2f2f"      
      minH="100vh"
      color="#f0fdf4"   
      display="flex"
      alignItems="center"
      justifyContent="center"
    >

      <VStack gap={6} textAlign="center" maxW="700px" p={6} bg="#486664ff"
borderRadius="xl"
boxShadow="xl"
>
        <Heading
  size="2xl"
  fontWeight="extrabold"
  letterSpacing="wide"
  color="#ecfdf5"
>
  Hafsa Habib
</Heading>


        <Text fontSize="lg" color="#c7e7df">
          Computer Science student at NFC IET Multan, focused on developing 
          practical skills through academic projects and hands-on learning.
        </Text>

    
      </VStack>
    </Box>
  );
}
