import {
  Title,
  Box,
  Flex,
  NavLink,
  Paper,
  Text,
  Table,
  ScrollArea,
  Button,
  Modal,
  TextInput,
  Radio,
  Textarea,
  Group,
  Badge,
  Divider,
  Tooltip,
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { IconLogout, IconEdit, IconTrash, IconListCheck, IconCheck } from '@tabler/icons-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [formDataList, setFormDataList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem('formDataList')) || [];
    setFormDataList(storedData);
  }, []);

  const handleLogout = () => {
    setLogoutModal(true);
    setTimeout(() => {
      localStorage.removeItem('user'); // optional: clear login session
      navigate('/');
    }, 1500);
  };

  const goToForm = () => {
    navigate('/form');
  };

  const handleDelete = (index) => {
    const updatedList = [...formDataList];
    updatedList.splice(index, 1);
    setFormDataList(updatedList);
    localStorage.setItem('formDataList', JSON.stringify(updatedList));
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData({ ...formDataList[index] });
    setModalOpen(true);
  };

  const handleEditChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    const updatedList = [...formDataList];
    updatedList[editIndex] = editData;
    setFormDataList(updatedList);
    localStorage.setItem('formDataList', JSON.stringify(updatedList));
    setModalOpen(false);
  };

  return (
    <>
      {/* Logout Modal */}
      <Modal
        opened={logoutModal}
        onClose={() => setLogoutModal(false)}
        centered
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <IconCheck color="green" />
            <span style={{ color: 'green' }}>Logout Successful</span>
          </div>
        }
        overlayProps={{ blur: 3, opacity: 0.5 }}
        styles={{
          content: {
            backgroundColor: '#1a1a2e',
            color: '#fff',
            border: '2px solid green',
            borderRadius: 10,
          },
        }}
      >
        <Text>Redirecting to Login...</Text>
      </Modal>

      {/* Edit Modal */}
      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Edit Submission"
        centered
      >
        {editData && (
          <Box>
            <TextInput
              label="First Name"
              value={editData.firstName}
              onChange={(e) => handleEditChange('firstName', e.target.value)}
            />
            <TextInput
              label="Last Name"
              value={editData.lastName}
              mt="sm"
              onChange={(e) => handleEditChange('lastName', e.target.value)}
            />
            <TextInput
              label="Birth Date"
              value={editData.birthDate}
              mt="sm"
              onChange={(e) => handleEditChange('birthDate', e.target.value)}
            />
            <Radio.Group
              label="Gender"
              value={editData.gender}
              onChange={(val) => handleEditChange('gender', val)}
              mt="sm"
            >
              <Group mt="xs">
                <Radio value="Male" label="Male" />
                <Radio value="Female" label="Female" />
                <Radio value="Decline" label="Decline to Answer" />
              </Group>
            </Radio.Group>
            <TextInput
              label="Phone Number"
              value={editData.phone}
              mt="sm"
              onChange={(e) => handleEditChange('phone', e.target.value)}
            />
            <TextInput
              label="Email Address"
              value={editData.email}
              mt="sm"
              onChange={(e) => handleEditChange('email', e.target.value)}
            />
            <Textarea
              label="Address"
              value={editData.address}
              mt="sm"
              onChange={(e) => handleEditChange('address', e.target.value)}
            />
            <Group position="right" mt="md">
              <Button onClick={handleSave}>Save</Button>
            </Group>
          </Box>
        )}
      </Modal>

      <Flex>
        {/* Sidebar */}
        <Paper
          withBorder
          shadow="md"
          p="md"
          w={240}
          h="100vh"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            backgroundColor: 'gray',
            color: 'white',
          }}
        >
          <Title order={3} mb="md" c="white">
            Dashboard
          </Title>
          <Divider mb="sm" color="gray" />
          <NavLink
            label="Dashboard"
            onClick={() => navigate('/dashboard')}
            icon={<IconListCheck size={18} />}
            active
            variant="light"
            color="gray"
          />
          <NavLink
            label="Form"
            onClick={goToForm}
            icon={<IconEdit size={18} />}
            variant="light"
            color="gray"
          />
          <NavLink
            label="Logout"
            onClick={handleLogout}
            icon={<IconLogout size={18} />}
            variant="light"
            color="red"
          />
        </Paper>

        {/* Main Content */}
        <Box ml={260} p="md" w="100%">
          <Title order={2} mb="lg">
            Submitted Records
          </Title>

          {formDataList.length === 0 ? (
            <Text color="dimmed">No form submissions found.</Text>
          ) : (
            <ScrollArea>
              <Table
                striped
                highlightOnHover
                withBorder
                withColumnBorders
                verticalSpacing="sm"
                fontSize="sm"
                mt="md"
              >
                <thead style={{ backgroundColor: '#1e1e1e', color: 'white' }}>
                  <tr>
                    <th>#</th>
                    <th>First</th>
                    <th>Last</th>
                    <th>DOB</th>
                    <th>Gender</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {formDataList.map((data, index) => (
                    <tr key={index}>
                      <td>
                        <Badge color="grape" variant="filled">
                          {index + 1}
                        </Badge>
                      </td>
                      <td>{data.firstName}</td>
                      <td>{data.lastName}</td>
                      <td>{data.birthDate}</td>
                      <td>
                        <Badge
                          color={
                            data.gender === 'Male'
                              ? 'blue'
                              : data.gender === 'Female'
                              ? 'pink'
                              : 'gray'
                          }
                        >
                          {data.gender}
                        </Badge>
                      </td>
                      <td>{data.phone}</td>
                      <td>{data.email}</td>
                      <td>{data.address}</td>
                      <td>
                        <Group spacing="xs">
                          <Tooltip label="Edit">
                            <Button
                              size="xs"
                              color="indigo"
                              onClick={() => handleEdit(index)}
                              leftIcon={<IconEdit size={16} />}
                              variant="light"
                            >
                              Edit
                            </Button>
                          </Tooltip>
                          <Tooltip label="Delete">
                            <Button
                              size="xs"
                              color="red"
                              onClick={() => handleDelete(index)}
                              leftIcon={<IconTrash size={16} />}
                              variant="light"
                            >
                              Delete
                            </Button>
                          </Tooltip>
                        </Group>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </ScrollArea>
          )}
        </Box>
      </Flex>
    </>
  );
}
