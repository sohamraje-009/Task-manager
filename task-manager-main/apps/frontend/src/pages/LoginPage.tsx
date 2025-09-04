import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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

// ✅ Schema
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

type FormType = z.infer<typeof formSchema>;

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
  } = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: 'xyz@gmail.com',
      password: 'xyz123'
    }
  });

  const onSubmit = async (data: FormType) => {
    try {
      setError(false);
      setErrorText('');
      setSubmitting(true);

      const loginUrl = import.meta.env.VITE_API_LOGIN;
      console.log('Login API URL:', loginUrl);

      if (!loginUrl) {
        setError(true);
        setErrorText('Login API endpoint is not set. Please check your .env file for VITE_API_LOGIN.');
        setSubmitting(false);
        return;
      }

      const response = await fetch(loginUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email,
          password: data.password
        })
      });

      if (response.ok) {
        const body = await response.json();
        setToken(body.access_token, body.refresh_token);
        navigate('/dashboard');
      } else {
        setSubmitting(false);
        const body = await response.json();
        setError(true);
        setErrorText(body.error || 'An unexpected error occurred');
      }
    } catch (error) {
      setError(true);
      setErrorText('An unexpected error has occurred');
      setSubmitting(false);
    }
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
        backgroundSize: '400% 400%',
        animation: 'rebelGradient 15s ease infinite',
        padding: '1rem',
        overflow: 'hidden'
      }}
    >
      <Container
        maxWidth="xs"
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '15px',
          padding: '2rem',
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(5px)',
          position: 'relative'
        }}
      >
        <Box sx={{ width: '30ch', marginX: 'auto' }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              marginBottom: '1rem',
              textAlign: 'center',
              color: '#3f51b5'
            }}
          >
            Welcome Back!
          </Typography>
        </Box>

        {/* ✅ Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack direction="column" spacing={1} alignItems="center">
            {/* Email */}
            <FormControl sx={{ m: 1, width: '30ch' }} variant="outlined">
              <InputLabel htmlFor="outlined-adornment-email">Email</InputLabel>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    label="Email"
                    id="outlined-adornment-email"
                    type="email"
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value)}
                  />
                )}
              />
              <FormHelperText id="email-error-text" error={!!errors.email}>
                {errors.email?.message}
              </FormHelperText>
            </FormControl>

            {/* Password */}
            <FormControl sx={{ m: 1, width: '30ch' }} variant="outlined">
              <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    label="Password"
                    id="outlined-adornment-password"
                    type={showPassword ? 'text' : 'password'}
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value)}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                )}
              />
              <FormHelperText id="password-error-text" error={!!errors.password}>
                {errors.password?.message}
              </FormHelperText>
            </FormControl>

            {/* Submit */}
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
                  '&:hover': { backgroundColor: '#388e3c' }
                }}
              >
                <span>Login</span>
              </LoadingButton>
            </Box>

            {/* Error Message */}
            {error && (
              <FormHelperText error={error} sx={{ marginTop: '1rem', textAlign: 'center' }}>
                {errorText}
              </FormHelperText>
            )}
          </Stack>
        </form>
      </Container>

      {/* Gradient Animation */}
      <style>
        {`
          @keyframes rebelGradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </Box>
  );
};

export default LoginPage;
