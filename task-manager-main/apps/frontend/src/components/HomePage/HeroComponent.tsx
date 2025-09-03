import { useContext, useState, useEffect } from 'react';
import { ThemeContext } from '../../context/ThemeContextProvider';
import { Box, Button, Typography } from '@mui/material';
import waveImgSrc from '../../assets/white-wave-bg.svg';
import noteImageSrc from '../../assets/note_image.png';

const typewriterWords = [
  'Task Manager',
  'टास्क मैनेजर', // 
  'कार्यप्रबन्धकःर', // 
  'タスクマネージャー', // 
];

const TYPING_SPEED = 120;
const DELETING_SPEED = 60;
const DELAY_BETWEEN_WORDS = 1200;

const HeroComponent = () => {
  const { theme } = useContext(ThemeContext);
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = typewriterWords[currentWordIdx];
    let timer: NodeJS.Timeout;
    if (!isDeleting && displayText.length < currentWord.length) {
      timer = setTimeout(() => {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      }, TYPING_SPEED);
    } else if (isDeleting && displayText.length > 0) {
      timer = setTimeout(() => {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
      }, DELETING_SPEED);
    } else if (!isDeleting && displayText.length === currentWord.length) {
      timer = setTimeout(() => setIsDeleting(true), DELAY_BETWEEN_WORDS);
    } else if (isDeleting && displayText.length === 0) {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentWordIdx((prev) => (prev + 1) % typewriterWords.length);
      }, 400);
    }
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentWordIdx]);

  return (
    <Box sx={{
      position: 'relative',
      width: '100%',
      height: { xs: '25rem', sm: '30rem', md: '35em' },
      overflow: 'hidden',
      background: 'linear-gradient(60deg, rgb(82, 67, 170), rgb(237, 80, 180) )',
      zIndex: 1,
    }}>
      {/* Jellyfish GIF background animation */}
      <Box
        component="img"
        src="/jelly.gif"
        alt="jellyfish-animation"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      />
      {/* Animated Gradient Keyframes */}
      <style>{`
        @keyframes gradientMove {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
        }
      `}</style>
      {/* Main Hero Content */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2rem',
          width: '100%',
          height: { xs: '25rem', sm: '30rem', md: '35em' },
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            padding: '1rem',
            maxWidth: '100%',
            mx: {
              xs: '2em',
              sm: '5rem',
              md: '8rem',
              lg: '11rem',
              xl: '14rem'
            }
          }}
        >
          <Box
            sx={{
              width: { xs: '100%', sm: '100%', md: '65%' },
              color: '#FFFFFF'
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontSize: {
                  xs: '1.5rem',
                  sm: '2rem',
                  md: '2.3rem',
                  lg: '2.3rem',
                  xl: '2.3rem'
                },
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                minHeight: '2.5em',
              }}
            >
              <span style={{
                borderRight: '2px solid #fff',
                paddingRight: '4px',
                whiteSpace: 'pre',
                animation: 'blink-cursor 0.8s steps(1) infinite',
              }}>{displayText}</span>
              <span style={{ marginLeft: '16px', position: 'relative', left: '8px', transition: 'left 0.2s' }}>helps you organize all tasks</span>
              <style>{`
                @keyframes blink-cursor {
                  0%, 100% { border-color: #fff; }
                  50% { border-color: transparent; }
                }
              `}</style>
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: {
                  xs: '0.8rem',
                  sm: '1rem',
                  md: '1.3rem',
                  lg: '1.3rem',
                  xl: '1.3rem'
                },
                lineHeight: { xs: '1rem', sm: '1.5rem' },
                mt: '0.5rem'
              }}
            >
              Keep everything in one place - even if you work from
              different locations.
            </Typography>
            <Button
              href={`/register`}
              variant="contained"
              sx={{ mt: '1rem' }}
            >
              Register
            </Button>
          </Box>
          <Box
            component="img"
            sx={{
              p: '0.5rem',
              height: 'auto',
              width: {
                sm: '15rem',
                md: '20rem',
                lg: '20rem',
                xl: '20rem'
              },
              display: { xs: 'none', sm: 'block' }
            }}
            src={noteImageSrc}
            alt="home-img"
          />
        </Box>
        <Box
          component="img"
          sx={{
            filter:
              theme === 'light'
                ? 'invert(0%)'
                : 'invert(100%) sepia(4%) saturate(6248%) hue-rotate(26deg) brightness(93%) contrast(86%)',
            height: { xs: '2rem', sm: '2rem', md: '5rem' },
            width: 1,
            position: 'absolute',
            bottom: 0
          }}
          src={waveImgSrc}
          alt="wave-img"
        />
      </Box>
    </Box>
  );
};

export default HeroComponent;
