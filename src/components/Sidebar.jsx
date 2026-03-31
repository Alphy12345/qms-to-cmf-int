import React from 'react';
import {
  Box,
  Drawer,
  Typography,
  Divider,
} from '@mui/material';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import BomNode from './BomNode';
import { bomTree } from '../data/demoData';

const DRAWER_WIDTH = 300;

function Sidebar({ orderSelected, selectedPart, onSelectPart }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          borderRight: '1px solid #e2e8f0',
          backgroundColor: '#ffffff',
          boxShadow: '2px 0 12px rgba(0,0,0,0.06)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        },
      }}
    >
      {/* Logo / Brand */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 2.5,
          py: 2,
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)',
          flexShrink: 0,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography sx={{ fontSize: '1rem', fontWeight: 800, color: '#fff' }}>Q</Typography>
        </Box>
        <Box>
          <Typography
            sx={{
              fontSize: '1.05rem',
              fontWeight: 700,
              color: '#fff',
              letterSpacing: '0.05em',
            }}
          >
            QMS
          </Typography>
          <Typography sx={{ fontSize: '0.65rem', color: '#94a3b8', letterSpacing: '0.08em' }}>
            QUALITY MANAGEMENT
          </Typography>
        </Box>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          borderTop: '1px solid #e2e8f0',
          flexShrink: 0,
          mt: 'auto',
        }}
      >
        <Typography sx={{ fontSize: '0.65rem', color: '#94a3b8', textAlign: 'center' }}>
          QMS v2.4.1 • © 2024 CMTI
        </Typography>
      </Box>
    </Drawer>
  );
}

export default Sidebar;
