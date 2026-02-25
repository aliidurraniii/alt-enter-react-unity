import { useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Formik, Form, Field as FormikField } from 'formik';
import * as Yup from 'yup';
import { Button, Text, VStack } from '@libs/design';
import { AuthFormField, AuthLayout } from '../components';
import { useAuth } from '../context/AuthContext';

const loginSchema = Yup.object().shape({
  email: Yup.string().email('Please enter a valid email address').required('Email is required'),
  password: Yup.string().required('Password is required'),
});

const initialValues = { email: '', password: '' };

export const Login = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, isLoading, navigate]);

  if (!isLoading && isAuthenticated) return null;

  return (
    <AuthLayout subtitle="Sign in to your account">
      <Formik
        initialValues={initialValues}
        validationSchema={loginSchema}
        onSubmit={async (values, { setStatus }) => {
          setStatus('');
          const result = await login(values.email, values.password);
          if (result.success) navigate('/dashboard', { replace: true });
          else setStatus(result.error ?? 'Login failed');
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

              <FormikField name="email">
                {({
                  field,
                  meta,
                }: {
                  field: object;
                  meta: { error?: string; touched?: boolean };
                }) => (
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
                {({
                  field,
                  meta,
                }: {
                  field: object;
                  meta: { error?: string; touched?: boolean };
                }) => (
                  <AuthFormField
                    label="Password"
                    type="password"
                    placeholder="••••••••"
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
                Sign in
              </Button>

              <Text
                py={2}
                px={3}
                borderRadius="md"
                bg="slate.50"
                fontSize="xs"
                color="slate.500"
                textAlign="center"
              >
                Demo:{' '}
                <Text as="span" fontWeight="600" color="slate.700">
                  admin@altenter.com
                </Text>{' '}
                /{' '}
                <Text as="span" fontWeight="600" color="slate.700">
                  admin123
                </Text>
              </Text>
            </VStack>
          </Form>
        )}
      </Formik>

      <Text fontSize="sm" color="slate.500" textAlign="center">
        Don&apos;t have an account?{' '}
        <RouterLink
          to="/signup"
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
          Sign up
        </RouterLink>
      </Text>
    </AuthLayout>
  );
};
