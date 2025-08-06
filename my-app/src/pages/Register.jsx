import { useState } from 'react';
import {
  Container,
  Paper,
  TextInput,
  PasswordInput,
  Button,
  Title,
  Group,
  Text,
  Modal,
} from '@mantine/core';
import { IconCheck, IconX } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modal, setModal] = useState({ opened: false, message: '', title: '', color: '', icon: null });
  const navigate = useNavigate();

  const openModal = (title, message, color, icon) => {
    setModal({
      opened: true,
      title,
      message,
      color,
      icon,
    });
  };

  const handleRegister = () => {
    if (name && email && password) {
      const users = JSON.parse(localStorage.getItem('users')) || [];

      // Check if user already exists
      const userExists = users.some((u) => u.email === email);
      if (userExists) {
        openModal('User already exists', 'Please login with your credentials.', 'red', <IconX />);
        return;
      }

      // Add new user
      const newUser = { name, email, password };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      openModal('Registration Successful', 'Account created. Redirecting to login...', 'green', <IconCheck />);
      setTimeout(() => navigate('/'), 2000);
    } else {
      openModal('Incomplete Fields', 'Please fill in all required fields.', 'orange', <IconX />);
    }
  };

  return (
    <>
      <Modal
        opened={modal.opened}
        onClose={() => setModal({ ...modal, opened: false })}
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {modal.icon}
            <span style={{ color: modal.color }}>{modal.title}</span>
          </div>
        }
        centered
        overlayProps={{ blur: 3, opacity: 0.5 }}
        styles={{
          content: {
            backgroundColor: '#1a1a2e',
            color: '#fff',
            border: `2px solid ${modal.color}`,
            borderRadius: 10,
          },
        }}
      >
        <Text>{modal.message}</Text>
      </Modal>

      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #2a2a40, #3c3c5c)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Container size={420}>
          <Title align="center" mb={20} style={{ color: '#fff' }}>
            Create an Account
          </Title>

          <Paper
            withBorder
            shadow="xl"
            p={30}
            radius="lg"
            style={{ backgroundColor: '#2e2e4d' }}
          >
            <TextInput
              label="Name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              styles={{
                input: { backgroundColor: '#1a1a2e', color: '#fff' },
                label: { color: '#ccc' },
              }}
            />

            <TextInput
              label="Email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              mt="md"
              styles={{
                input: { backgroundColor: '#1a1a2e', color: '#fff' },
                label: { color: '#ccc' },
              }}
            />

            <PasswordInput
              label="Password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              mt="md"
              styles={{
                input: { backgroundColor: '#1a1a2e', color: '#fff' },
                label: { color: '#ccc' },
              }}
            />

            <Button
              fullWidth
              mt="xl"
              radius="md"
              color="violet"
              size="md"
              onClick={handleRegister}
            >
              Register
            </Button>

            <Group position="apart" mt="md">
              <Text size="sm" c="dimmed">
                Already have an account?
              </Text>
              <Button variant="subtle" size="xs" onClick={() => navigate('/')}>
                Login
              </Button>
            </Group>
          </Paper>
        </Container>
      </div>
    </>
  );
}
