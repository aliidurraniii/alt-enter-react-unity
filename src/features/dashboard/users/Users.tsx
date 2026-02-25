import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field as FormikField } from 'formik';
import * as Yup from 'yup';
import { Pencil, Trash2 } from 'lucide-react';

import {
  Box,
  Button,
  DialogActionTrigger,
  DialogBackdrop,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
  FieldLabel,
  FieldRoot,
  Grid,
  HStack,
  Input,
  Portal,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRoot,
  TableRow,
  Text,
  VStack,
} from '@libs/design';

import { useAuth } from '../../auth';
import type { UserRole } from '../../auth/types';
import {
  AddUserButton,
  ErrorAlert,
  PageHeader,
  RoleBadge,
  StatCard,
  TableFilters,
  UserAvatar,
  UserFormField,
  UserSelectField,
} from './components';
import { ROLES, TIERS } from './constants';
import { addUser, deleteUser, getUsers, subscribeUsers, updateUser } from './store/usersStore';

const inputFocusProps = {
  borderColor: 'slate.200',
  _focus: { borderColor: 'primary.600', boxShadow: '0 0 0 1px var(--chakra-colors-primary-600)' },
};

const tableHeaderProps = {
  py: 3,
  px: 4,
  fontWeight: '600' as const,
  color: 'slate.700' as const,
  fontSize: 'xs' as const,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.04em' as const,
};

export const Users = () => {
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState(getUsers());
  const [addOpen, setAddOpen] = useState(false);
  const [editUser, setEditUser] = useState<(typeof users)[0] | null>(null);
  const [deleteUserForConfirm, setDeleteUserForConfirm] = useState<(typeof users)[0] | null>(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'' | UserRole>('');
  const [tierFilter, setTierFilter] = useState('');

  const canAccess = currentUser?.role === 'super_admin' || currentUser?.role === 'sub_admin';

  useEffect(() => {
    if (!canAccess) navigate('/dashboard', { replace: true });
  }, [canAccess, navigate]);

  useEffect(() => {
    return subscribeUsers(() => setUsers(getUsers()));
  }, []);

  const managedUsers = users.filter((u) => u.role !== 'super_admin' || u.id === currentUser?.id);

  const filteredUsers = managedUsers.filter((u) => {
    const matchesSearch =
      !searchQuery.trim() ||
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = !roleFilter || u.role === roleFilter;
    const matchesTier = !tierFilter || u.tier === tierFilter;
    return matchesSearch && matchesRole && matchesTier;
  });
  const superAdminCount = users.filter((u) => u.role === 'super_admin').length;
  const subAdminCount = users.filter((u) => u.role === 'sub_admin').length;
  const customerAdminCount = users.filter((u) => u.role === 'customer_admin').length;

  const statCards = [
    { label: 'Total users', value: users.length.toString(), accent: 'primary.600' },
    { label: 'Super admins', value: superAdminCount.toString(), accent: 'primary.600' },
    { label: 'Sub admins', value: subAdminCount.toString(), accent: 'secondary.600' },
    { label: 'Customer admins', value: customerAdminCount.toString(), accent: 'indigo.500' },
  ];

  const openAdd = () => {
    setError('');
    setAddOpen(true);
  };

  return (
    <VStack align="stretch" gap={4}>
      <PageHeader
        title="Users"
        description="Add and manage users. Assign roles and tiers."
        action={<AddUserButton onClick={openAdd} />}
      />

      <Grid templateColumns={{ base: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }} gap={2}>
        {statCards.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} accent={stat.accent} />
        ))}
      </Grid>

      <Box
        borderRadius="lg"
        bg="white"
        borderWidth="1px"
        borderColor="slate.200"
        boxShadow="card"
        overflow="hidden"
      >
        {managedUsers.length === 0 ? (
          <Box p={12} textAlign="center">
            <Text fontSize="sm" color="slate.500" mb={4}>
              No users yet. Add your first user to get started.
            </Text>
            <AddUserButton onClick={() => setAddOpen(true)} />
          </Box>
        ) : (
          <>
            <TableFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              roleFilter={roleFilter}
              onRoleFilterChange={setRoleFilter}
              tierFilter={tierFilter}
              onTierFilterChange={setTierFilter}
            />
            <TableRoot size="sm">
              <TableHeader>
                <TableRow bg="slate.100" _hover={{ bg: 'slate.100' }}>
                  <TableColumnHeader {...tableHeaderProps}>User</TableColumnHeader>
                  <TableColumnHeader {...tableHeaderProps}>Role</TableColumnHeader>
                  <TableColumnHeader {...tableHeaderProps}>Tier</TableColumnHeader>
                  <TableColumnHeader {...tableHeaderProps}>Games</TableColumnHeader>
                  <TableColumnHeader {...tableHeaderProps}>Last active</TableColumnHeader>
                  {(currentUser?.role === 'super_admin' || currentUser?.role === 'sub_admin') && (
                    <TableColumnHeader {...tableHeaderProps} textAlign="right">
                      Actions
                    </TableColumnHeader>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 && (searchQuery || roleFilter || tierFilter) ? (
                  <TableRow>
                    <TableCell colSpan={6} py={12} textAlign="center">
                      <Text fontSize="sm" color="slate.500">
                        No users match your filters.
                      </Text>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((u, idx) => (
                    <TableRow
                      key={u.id}
                      bg={idx % 2 === 1 ? 'blackAlpha.50' : 'transparent'}
                      _hover={{ bg: 'slate.100' }}
                      transition="background 0.15s ease"
                    >
                      <TableCell py={3} px={4}>
                        <HStack gap={3}>
                          <UserAvatar name={u.name} />
                          <Box>
                            <Text fontWeight="500" color="slate.800" fontSize="sm">
                              {u.name}
                            </Text>
                            <Text fontSize="xs" color="slate.500">
                              {u.email}
                            </Text>
                          </Box>
                        </HStack>
                      </TableCell>
                      <TableCell py={3} px={4}>
                        <RoleBadge role={u.role} />
                      </TableCell>
                      <TableCell py={3} px={4}>
                        <Text fontSize="xs" color="slate.600">
                          {u.tier}
                        </Text>
                      </TableCell>
                      <TableCell py={3} px={4}>
                        <Text fontSize="xs" color="slate.600">
                          {u.gamesCount}
                        </Text>
                      </TableCell>
                      <TableCell py={3} px={4}>
                        <Text fontSize="xs" color="slate.500">
                          {u.lastActive}
                        </Text>
                      </TableCell>
                      {(currentUser?.role === 'super_admin' ||
                        currentUser?.role === 'sub_admin') && (
                        <TableCell py={3} px={4} textAlign="right">
                          <HStack gap={1} justify="flex-end">
                            <Button
                              size="xs"
                              variant="outline"
                              borderColor="slate.200"
                              color="slate.600"
                              _hover={{
                                bg: 'slate.100',
                                borderColor: 'primary.600',
                                color: 'primary.600',
                              }}
                              onClick={() => {
                                setEditUser(u);
                                setError('');
                              }}
                            >
                              <HStack gap={1}>
                                <Pencil size={12} />
                                <span>Edit</span>
                              </HStack>
                            </Button>
                            {u.role !== 'super_admin' && (
                              <Button
                                size="xs"
                                variant="outline"
                                colorPalette="red"
                                borderColor="red.200"
                                color="red.600"
                                _hover={{ bg: 'red.50', borderColor: 'red.600' }}
                                onClick={() => setDeleteUserForConfirm(u)}
                              >
                                <HStack gap={1}>
                                  <Trash2 size={12} />
                                  <span>Delete</span>
                                </HStack>
                              </Button>
                            )}
                          </HStack>
                        </TableCell>
                      )}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </TableRoot>
          </>
        )}
      </Box>

      <AddUserDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSuccess={() => setAddOpen(false)}
        error={error}
        setError={setError}
        isSubmitting={isSubmitting}
        setIsSubmitting={setIsSubmitting}
        currentUserRole={currentUser?.role}
      />

      {editUser && (
        <EditUserDialog
          user={editUser}
          onClose={() => setEditUser(null)}
          onSuccess={() => setEditUser(null)}
          error={error}
          setError={setError}
          isSubmitting={isSubmitting}
          setIsSubmitting={setIsSubmitting}
        />
      )}

      {deleteUserForConfirm && (
        <DeleteUserDialog
          user={deleteUserForConfirm}
          onClose={() => setDeleteUserForConfirm(null)}
          onSuccess={() => setDeleteUserForConfirm(null)}
        />
      )}
    </VStack>
  );
};

interface AddUserDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  error: string;
  setError: (s: string) => void;
  isSubmitting: boolean;
  setIsSubmitting: (v: boolean) => void;
  currentUserRole?: UserRole;
}

const addUserSchema = (currentUserRole?: UserRole) => {
  const roleOptions =
    currentUserRole === 'super_admin'
      ? ['super_admin', 'sub_admin', 'customer_admin']
      : ['sub_admin', 'customer_admin'];
  return Yup.object().shape({
    name: Yup.string()
      .min(2, 'Name must be at least 2 characters')
      .required('Full name is required'),
    email: Yup.string().email('Please enter a valid email address').required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
    role: Yup.string()
      .oneOf(roleOptions as string[])
      .required('Role is required'),
    tier: Yup.string().when('role', {
      is: (v: string) => v === 'customer_admin',
      then: (schema) => schema.required('Tier is required for customer admins'),
      otherwise: (schema) => schema.notRequired(),
    }),
  });
};

const addUserInitialValues = {
  name: '',
  email: '',
  password: '',
  role: 'sub_admin' as UserRole,
  tier: 'Starter',
};

function AddUserDialog({
  open,
  onClose,
  onSuccess,
  setError,
  currentUserRole,
}: AddUserDialogProps) {
  const roleOptions =
    currentUserRole === 'super_admin' ? ROLES : ROLES.filter((r) => r.value !== 'super_admin');
  const tierOptions = TIERS.map((t) => ({ value: t, label: t }));

  return (
    <DialogRoot open={open} onOpenChange={(e) => !e.open && onClose()} size="md" placement="center">
      <Portal>
        <DialogBackdrop bg="blackAlpha.600" backdropFilter="blur(4px)" />
        <DialogPositioner>
          <DialogContent
            borderRadius="xl"
            borderWidth="1px"
            borderColor="slate.200"
            boxShadow="dialog"
            maxW="md"
          >
            <DialogHeader borderBottomWidth="1px" borderColor="slate.100" pb={4}>
              <DialogTitle fontSize="md" fontWeight="600" color="slate.800">
                Add user
              </DialogTitle>
              <DialogCloseTrigger />
            </DialogHeader>
            <Formik
              initialValues={addUserInitialValues}
              validationSchema={addUserSchema(currentUserRole)}
              onSubmit={async (values, { setStatus, resetForm }) => {
                setStatus('');
                setError('');
                const result = addUser({
                  name: values.name,
                  email: values.email,
                  password: values.password,
                  role: values.role,
                  tier: values.role === 'customer_admin' ? values.tier : undefined,
                });
                if (result.success) {
                  resetForm();
                  onSuccess();
                } else {
                  setStatus(result.error ?? 'Failed to add user');
                  setError(result.error ?? '');
                }
              }}
              enableReinitialize
            >
              {({ status, isSubmitting, setFieldValue, values }) => (
                <Form>
                  <DialogBody pt={4}>
                    {status && <ErrorAlert message={status} />}
                    <VStack gap={4} align="stretch">
                      <FormikField name="name">
                        {({
                          field,
                          meta,
                        }: {
                          field: { value: string };
                          meta: { touched?: boolean; error?: string };
                        }) => (
                          <UserFormField
                            label="Full name"
                            value={field.value}
                            onChange={(v) => setFieldValue('name', v)}
                            placeholder="Jane Doe"
                            required
                            invalid={!!(meta.touched && meta.error)}
                            error={meta.error}
                          />
                        )}
                      </FormikField>
                      <FormikField name="email">
                        {({
                          field,
                          meta,
                        }: {
                          field: { value: string };
                          meta: { touched?: boolean; error?: string };
                        }) => (
                          <UserFormField
                            label="Email"
                            type="email"
                            value={field.value}
                            onChange={(v) => setFieldValue('email', v)}
                            placeholder="jane@example.com"
                            required
                            invalid={!!(meta.touched && meta.error)}
                            error={meta.error}
                          />
                        )}
                      </FormikField>
                      <FormikField name="password">
                        {({
                          field,
                          meta,
                        }: {
                          field: { value: string };
                          meta: { touched?: boolean; error?: string };
                        }) => (
                          <UserFormField
                            label="Password"
                            type="password"
                            value={field.value}
                            onChange={(v) => setFieldValue('password', v)}
                            placeholder="••••••••"
                            required
                            minLength={6}
                            invalid={!!(meta.touched && meta.error)}
                            error={meta.error}
                          />
                        )}
                      </FormikField>
                      <FormikField name="role">
                        {({
                          field,
                          meta,
                        }: {
                          field: { value: string };
                          meta: { touched?: boolean; error?: string };
                        }) => (
                          <UserSelectField
                            label="Role"
                            value={field.value}
                            onChange={(v) => setFieldValue('role', v)}
                            options={roleOptions}
                            invalid={!!(meta.touched && meta.error)}
                            error={meta.error}
                          />
                        )}
                      </FormikField>
                      {values.role === 'customer_admin' && (
                        <FormikField name="tier">
                          {({
                            field,
                            meta,
                          }: {
                            field: { value: string };
                            meta: { touched?: boolean; error?: string };
                          }) => (
                            <UserSelectField
                              label="Tier"
                              value={field.value}
                              onChange={(v) => setFieldValue('tier', v)}
                              options={tierOptions}
                              invalid={!!(meta.touched && meta.error)}
                              error={meta.error}
                            />
                          )}
                        </FormikField>
                      )}
                    </VStack>
                  </DialogBody>
                  <DialogFooter borderTopWidth="1px" borderColor="slate.100" pt={4}>
                    <DialogActionTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        borderColor="slate.200"
                        color="slate.600"
                        _hover={{ bg: 'slate.100' }}
                      >
                        Cancel
                      </Button>
                    </DialogActionTrigger>
                    <Button
                      type="submit"
                      size="sm"
                      variant="solid"
                      bg="primary.600"
                      color="white"
                      fontWeight="600"
                      fontSize="sm"
                      py={3}
                      _hover={{ bg: 'primary.700', transform: 'translateY(-1px)' }}
                      _active={{ transform: 'translateY(0)' }}
                      transition="all 0.2s"
                      boxShadow="md"
                      loading={isSubmitting}
                    >
                      Add user
                    </Button>
                  </DialogFooter>
                </Form>
              )}
            </Formik>
          </DialogContent>
        </DialogPositioner>
      </Portal>
    </DialogRoot>
  );
}

interface EditUserDialogProps {
  user: { id: string; name: string; email: string; role: UserRole; tier: string };
  onClose: () => void;
  onSuccess: () => void;
  error: string;
  setError: (s: string) => void;
  isSubmitting: boolean;
  setIsSubmitting: (v: boolean) => void;
}

function EditUserDialog({
  user,
  onClose,
  onSuccess,
  error,
  setError,
  isSubmitting,
  setIsSubmitting,
}: EditUserDialogProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(user.role);
  const [tier, setTier] = useState(user.tier);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    const result = updateUser(user.id, {
      name,
      email,
      role,
      tier: role === 'customer_admin' ? tier : '—',
      ...(password ? { password } : {}),
    });
    setIsSubmitting(false);
    if (result.success) {
      onSuccess();
    } else {
      setError(result.error ?? 'Failed to update user');
    }
  };

  const roleOptions = ROLES.filter((r) => r.value !== 'super_admin');

  return (
    <DialogRoot
      open={!!user}
      onOpenChange={(e) => !e.open && onClose()}
      size="md"
      placement="center"
    >
      <Portal>
        <DialogBackdrop bg="blackAlpha.600" backdropFilter="blur(4px)" />
        <DialogPositioner>
          <DialogContent
            borderRadius="xl"
            borderWidth="1px"
            borderColor="slate.200"
            boxShadow="dialog"
            maxW="md"
          >
            <DialogHeader borderBottomWidth="1px" borderColor="slate.100" pb={4}>
              <DialogTitle fontSize="md" fontWeight="600" color="slate.800">
                Edit user
              </DialogTitle>
              <DialogCloseTrigger />
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <DialogBody pt={4}>
                {error && <ErrorAlert message={error} />}
                <VStack gap={4} align="stretch">
                  <UserFormField label="Full name" value={name} onChange={setName} required />
                  <UserFormField
                    label="Email"
                    type="email"
                    value={email}
                    onChange={setEmail}
                    required
                  />
                  <FieldRoot>
                    <FieldLabel fontSize="sm" color="slate.700" fontWeight="500">
                      New password{' '}
                      <Text as="span" color="slate.500" fontWeight="400">
                        (leave blank to keep)
                      </Text>
                    </FieldLabel>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      minLength={6}
                      size="sm"
                      {...inputFocusProps}
                    />
                  </FieldRoot>
                  <UserSelectField
                    label="Role"
                    value={role}
                    onChange={(v) => setRole(v as UserRole)}
                    options={roleOptions}
                  />
                  {role === 'customer_admin' && (
                    <UserSelectField
                      label="Tier"
                      value={tier}
                      onChange={setTier}
                      options={TIERS.map((t) => ({ value: t, label: t }))}
                    />
                  )}
                </VStack>
              </DialogBody>
              <DialogFooter borderTopWidth="1px" borderColor="slate.100" pt={4}>
                <DialogActionTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    borderColor="slate.200"
                    color="slate.600"
                    _hover={{ bg: 'slate.100' }}
                  >
                    Cancel
                  </Button>
                </DialogActionTrigger>
                <Button
                  type="submit"
                  size="sm"
                  variant="solid"
                  bg="primary.600"
                  color="white"
                  fontWeight="600"
                  fontSize="sm"
                  py={3}
                  _hover={{ bg: 'primary.700', transform: 'translateY(-1px)' }}
                  _active={{ transform: 'translateY(0)' }}
                  transition="all 0.2s"
                  boxShadow="md"
                  loading={isSubmitting}
                >
                  Save changes
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </DialogPositioner>
      </Portal>
    </DialogRoot>
  );
}

interface DeleteUserDialogProps {
  user: { id: string; name: string; email: string };
  onClose: () => void;
  onSuccess: () => void;
}

function DeleteUserDialog({ user, onClose, onSuccess }: DeleteUserDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async () => {
    setError('');
    setIsDeleting(true);
    const result = deleteUser(user.id);
    setIsDeleting(false);
    if (result.success) {
      onSuccess();
    } else {
      setError(result.error ?? 'Failed to delete user');
    }
  };

  return (
    <DialogRoot
      open={!!user}
      onOpenChange={(e) => !e.open && onClose()}
      size="sm"
      placement="center"
    >
      <Portal>
        <DialogBackdrop bg="blackAlpha.600" backdropFilter="blur(4px)" />
        <DialogPositioner>
          <DialogContent
            borderRadius="xl"
            borderWidth="1px"
            borderColor="slate.200"
            boxShadow="dialog"
            maxW="sm"
          >
            <DialogHeader borderBottomWidth="1px" borderColor="slate.100" pb={4}>
              <DialogTitle fontSize="md" fontWeight="600" color="slate.800">
                Delete user
              </DialogTitle>
              <DialogCloseTrigger />
            </DialogHeader>
            <DialogBody pt={4}>
              {error && <ErrorAlert message={error} />}
              <Text fontSize="sm" color="slate.600">
                Are you sure you want to delete{' '}
                <Text as="span" fontWeight="600" color="slate.800">
                  {user.name}
                </Text>{' '}
                ({user.email})? This action cannot be undone.
              </Text>
            </DialogBody>
            <DialogFooter borderTopWidth="1px" borderColor="slate.100" pt={4}>
              <DialogActionTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  borderColor="slate.200"
                  color="slate.600"
                  _hover={{ bg: 'slate.100' }}
                >
                  Cancel
                </Button>
              </DialogActionTrigger>
              <Button
                size="sm"
                colorPalette="red"
                bg="red.600"
                color="white"
                _hover={{ bg: 'red.700' }}
                onClick={handleDelete}
                loading={isDeleting}
              >
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </DialogPositioner>
      </Portal>
    </DialogRoot>
  );
}
