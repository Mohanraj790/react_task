import {
  TextInput,
  Button,
  Container,
  Group,
  Title,
  Radio,
  Textarea,
  Box,
  Notification,
  Paper,
  Divider,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useState } from 'react';
import { IconCheck } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

export default function FormPage() {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);

  const form = useForm({
    initialValues: {
      firstName: '',
      lastName: '',
      birthDate: '',
      gender: '',
      phone: '',
      email: '',
      address: '',
    },

    validate: {
      firstName: (value) => value.trim() ? null : 'First name is required',
      lastName: (value) => value.trim() ? null : 'Last name is required',
      birthDate: (value) => value ? null : 'Birth date is required',
      gender: (value) => value ? null : 'Please select a gender',
      phone: (value) => /^\d{10}$/.test(value) ? null : 'Enter a valid 10-digit phone number',
      email: (value) => /^\S+@\S+\.\S+$/.test(value) ? null : 'Invalid email address',
      address: (value) => value.trim() ? null : 'Address is required',
    },
  });

  const handleSubmit = (values) => {
    const existingData = JSON.parse(localStorage.getItem('formDataList')) || [];
    existingData.push(values);
    localStorage.setItem('formDataList', JSON.stringify(existingData));

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <Container size="sm" pt={60}>
      <Paper
        shadow="xl"
        radius="lg"
        p="xl"
        withBorder
        style={{ backgroundColor: '#f9f9fc' }}
      >
        <Title order={2} align="center" mb="lg" style={{ color: '#1c1f4a' }}>
          User Registration Form
        </Title>
        <Divider mb="md" />

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label="First Name"
            placeholder=""
            withAsterisk
            radius="md"
            {...form.getInputProps('firstName')}
          />
          <TextInput
            label="Last Name"
            placeholder=""
            mt="sm"
            withAsterisk
            radius="md"
            {...form.getInputProps('lastName')}
          />
          <TextInput
            label="Birth Date"
            type="date"
            mt="sm"
            withAsterisk
            radius="md"
            {...form.getInputProps('birthDate')}
          />
          <Radio.Group
            label="Gender"
            mt="sm"
            withAsterisk
            {...form.getInputProps('gender')}
          >
            <Group mt="xs">
              <Radio value="Male" label="Male" />
              <Radio value="Female" label="Female" />
              {/* <Radio value="Decline to Answer" label="Decline to Answer" /> */}
            </Group>
          </Radio.Group>
          <TextInput
            label="Phone Number"
            placeholder=""
            mt="sm"
            withAsterisk
            radius="md"
            {...form.getInputProps('phone')}
            maxLength={10}
            onKeyDown={(e) => {
              const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
              const isNumber = /[0-9]/.test(e.key);
              const isAllowedKey = allowedKeys.includes(e.key);

              const currentValue = form.values.phone;

              if (!isNumber && !isAllowedKey) {
                e.preventDefault();
              }

              if (isNumber && currentValue.length >= 10 && !isAllowedKey) {
                e.preventDefault();
              }
            }}
          />
          <TextInput
            label="Email Address"
            placeholder="example@email.com"
            mt="sm"
            withAsterisk
            radius="md"
            {...form.getInputProps('email')}
          />
          <Textarea
            label="Address"
            placeholder=""
            mt="sm"
            withAsterisk
            radius="md"
            autosize
            minRows={3}
            {...form.getInputProps('address')}
          />
          <Group position="right" mt="xl">
            <Button type="submit" radius="md" size="md">
              Submit
            </Button>
          </Group>
        </form>
      </Paper>

      {showPopup && (
        <Box mt="lg" style={{ display: 'flex', justifyContent: 'center' }}>
          <Notification
            icon={<IconCheck />}
            color="green"
            title="Submitted!"
            radius="md"
            withBorder
          >
            Form submitted successfully!
          </Notification>
        </Box>
      )}
    </Container>
  );
}
