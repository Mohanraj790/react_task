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

export default function Login() {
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

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const matchedUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (matchedUser) {
      localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));
      openModal('Login Successful', 'Welcome back! Redirecting to dashboard...', 'green', <IconCheck />);
      setTimeout(() => navigate('/dashboard'), 1500);
    } else {
      openModal('Login Failed', 'Invalid email or password.', 'red', <IconX />);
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
          background: 'linear-gradient(135deg, #1e1e2f, #3e3e50)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Container size={420}>
          <Title align="center" mb={20} style={{ color: '#fff' }}>
            Welcome Back
          </Title>

          <Paper withBorder shadow="xl" p={30} radius="lg" style={{ background: '#2b2b3c' }}>
            <TextInput
              label="Email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              styles={{ input: { backgroundColor: '#1a1a2e', color: '#fff' }, label: { color: '#ccc' } }}
            />

            <PasswordInput
              label="Password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              mt="md"
              styles={{ input: { backgroundColor: '#1a1a2e', color: '#fff' }, label: { color: '#ccc' } }}
            />

            <Button fullWidth mt="xl" radius="md" color="violet" size="md" onClick={handleLogin}>
              Login
            </Button>

            <Group position="apart" mt="md">
              <Text size="sm" c="dimmed">
                Don’t have an account?
              </Text>
              <Button variant="subtle" size="xs" onClick={() => navigate('/register')}>
                Register
              </Button>
            </Group>
          </Paper>
        </Container>
      </div>
    </>
  );
}
