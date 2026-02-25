import { useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Formik, Form, Field as FormikField } from 'formik';
import * as Yup from 'yup';
import { Button, Text, VStack } from '@libs/design';
import { AuthFormField, AuthLayout, AuthSelectField } from '../components';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types';

const ROLES: { value: UserRole; label: string }[] = [
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'customer_admin', label: 'Customer Admin' },
];

const signupSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Full name is required'),
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  role: Yup.string()
    .oneOf(['super_admin', 'customer_admin'])
    .required('Role is required'),
});

const initialValues = {
  name: '',
  email: '',
  password: '',
  role: 'customer_admin' as UserRole,
};

export const Signup = () => {
  const navigate = useNavigate();
  const { signup, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, isLoading, navigate]);

  if (!isLoading && isAuthenticated) return null;

  return (
    <AuthLayout subtitle="Create your account">
      <Formik
        initialValues={initialValues}
        validationSchema={signupSchema}
        onSubmit={async (values, { setStatus }) => {
          setStatus('');
          const result = await signup(
            values.email,
            values.password,
            values.name,
            values.role
          );
          if (result.success) {
            navigate('/dashboard', { replace: true });
          } else {
            setStatus(result.error ?? 'Signup failed');
          }
        }}
      >
        {({ status, isSubmitting }) => (
          <Form>
            <VStack gap={5} align="stretch">
              {status && (
                <Text
                  py={2}
                  px={4}
                  borderRadius="md"
                  bg="red.50"
                  color="red.700"
                  fontSize="xs"
                  fontWeight="500"
                  borderLeftWidth="4px"
                  borderLeftColor="red.500"
                >
                  {status}
                </Text>
              )}

              <FormikField name="name">
                {({ field, meta }: { field: object; meta: { error?: string; touched?: boolean } }) => (
                  <AuthFormField
                    label="Full name"
                    placeholder="Jane Doe"
                    field={field}
                    meta={meta}
                  />
                )}
              </FormikField>

              <FormikField name="email">
                {({ field, meta }: { field: object; meta: { error?: string; touched?: boolean } }) => (
                  <AuthFormField
                    label="Email"
                    type="email"
                    placeholder="you@company.com"
                    field={field}
                    meta={meta}
                  />
                )}
              </FormikField>

              <FormikField name="password">
                {({ field, meta }: { field: object; meta: { error?: string; touched?: boolean } }) => (
                  <AuthFormField
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    field={field}
                    meta={meta}
                  />
                )}
              </FormikField>

              <FormikField name="role">
                {({
                  field,
                  meta,
                }: {
                  field: {
                    name: string;
                    value: UserRole;
                    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
                    onBlur: (e: React.FocusEvent<HTMLSelectElement>) => void;
                  };
                  meta: { error?: string; touched?: boolean };
                }) => (
                  <AuthSelectField
                    label="Role"
                    options={ROLES}
                    field={field}
                    meta={meta}
                  />
                )}
              </FormikField>

              <Button
                type="submit"
                size="md"
                w="full"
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
                mt={1}
              >
                Create account
              </Button>
            </VStack>
          </Form>
        )}
      </Formik>

      <Text fontSize="sm" color="slate.500" textAlign="center">
        Already have an account?{' '}
        <RouterLink
          to="/login"
          style={{
            color: 'var(--chakra-colors-primary-500)',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'color 0.2s',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.color = 'var(--chakra-colors-primary-600)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = 'var(--chakra-colors-primary-500)';
          }}
        >
          Sign in
        </RouterLink>
      </Text>
    </AuthLayout>
  );
};
