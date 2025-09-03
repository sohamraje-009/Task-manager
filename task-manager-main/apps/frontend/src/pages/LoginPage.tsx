import { useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import FormHelperText from '@mui/material/FormHelperText';
import LoadingButton from '@mui/lab/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import {
  Box,
  Container,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useAuth } from '../context/AuthContextProvider';

const formSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email')
    .trim(),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(3, 'Password must have min 3 characters')
});

type formType = z.infer<typeof formSchema>;

const LoginPage = () => {
  const navigate = useNavigate();
  const { setToken } = useAuth();

  const [error, setError] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<formType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      setError(false);
      setErrorText('');
      setSubmitting(true);
      const response = await fetch(
        `${import.meta.env.VITE_API_LOGIN}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: data.email,
            password: data.password
          })
        }
      );

      if (response.ok) {
        const body = await response.json();
        setToken(body.access_token, body.refresh_token);
        navigate('/dashboard');
      } else {
        setSubmitting(false);
        const body = await response.json();
        if (body.error) {
          setError(true);
          setErrorText(body.error);
        } else {
          setError(true);
          setErrorText('An unexpected error occurred');
        }
      }
    } catch (error) {
      setError(true);
      setErrorText('An unexpected error is occured');
      setSubmitting(false);
    }
  };

  const handleClickShowPassword = () =>
    setShowPassword((show) => !show);

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // Rebel effect: animated gradient background
        background: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
        backgroundSize: '400% 400%',
        animation: 'rebelGradient 15s ease infinite',
        padding: '1rem',
        overflow: 'hidden', // Ensures the gradient edges don't cause scrollbars
      }}
    >
      <Container maxWidth="xs"
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '15px',
          padding: '2rem',
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(5px)',
          position: 'relative',
        }}
      >
        <Box sx={{ width: '30ch', marginX: 'auto' }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              marginBottom: '1rem',
              textAlign: 'center',
              color: '#3f51b5',
            }}
          >
            Welcome Back!
          </Typography>
        </Box>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack direction={'column'} spacing={1} alignItems={'center'}>
            <FormControl
              sx={{ m: 1, width: '30ch' }}
              variant="outlined"
            >
              <InputLabel htmlFor="outlined-adornment-email">
                Email
              </InputLabel>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    label="Email"
                    id="outlined-adornment-email"
                    type="email"
                    {...field}
                  />
                )}
              />
              <FormHelperText
                id="email-error-text"
                error={errors.email?.message !== '' ? true : false}
              >
                {errors.email?.message}
              </FormHelperText>
            </FormControl>

            <FormControl
              sx={{ m: 1, width: '30ch' }}
              variant="outlined"
            >
              <InputLabel htmlFor="outlined-adornment-password">
                Password
              </InputLabel>
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    label="Password"
                    id="outlined-adornment-password"
                    type={showPassword ? 'text' : 'password'}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                        >
                          {showPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    }
                    {...field}
                  />
                )}
              />
              <FormHelperText
                id="password-error-text"
                error={errors.password?.message !== '' ? true : false}
              >
                {errors.password?.message}
              </FormHelperText>
            </FormControl>

            <Box sx={{ textAlign: 'center', marginTop: '1rem' }}>
              <LoadingButton
                type="submit"
                size="large"
                endIcon={<SendIcon />}
                loading={submitting}
                loadingPosition="end"
                variant="contained"
                sx={{
                  width: '10rem',
                  backgroundColor: '#4caf50',
                  '&:hover': {
                    backgroundColor: '#388e3c',
                  },
                }}
              >
                <span>Login</span>
              </LoadingButton>
            </Box>
            {error && (
              <FormHelperText error={error} sx={{ marginTop: '1rem', textAlign: 'center' }}>
                {errorText}
              </FormHelperText>
            )}
          </Stack>
        </form>
      </Container>
      {/* Global Style for Keyframes */}
      <style>
        {`
          @keyframes rebelGradient {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }
        `}
      </style>
    </Box>
  );
};

export default LoginPage;