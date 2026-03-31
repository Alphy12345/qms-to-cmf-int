import React, { useState } from 'react';
import {
  Box,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Typography,
  Paper,
  Tabs,
  Tab,
  IconButton,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SearchIcon from '@mui/icons-material/Search';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Dashboard, { OrderTable, EmptyState } from './pages/Dashboard';
import InspectionDetails from './pages/InspectionDetails';
import Reports from './pages/Reports';
import BomNode from './components/BomNode';
import { demoOrders, bomTree } from './data/demoData';

const theme = createTheme({
  palette: {
    primary: { main: '#0ea5e9' },
    secondary: { main: '#6366f1' },
    background: { default: '#f0f4f8' },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
    },
  },
});

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon sx={{ fontSize: 18 }} /> },
  {
    id: 'inspection',
    label: 'Inspection Details',
    icon: <SearchIcon sx={{ fontSize: 18 }} />,
  },
  { id: 'reports', label: 'Inspection Report', icon: <AssessmentIcon sx={{ fontSize: 18 }} /> },
];

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedPart, setSelectedPart] = useState(null);

  const handleSelectOrder = (orderId) => {
    setSelectedOrder(orderId);
    setSelectedPart(null);
    setActivePage('dashboard'); // Default to dashboard view on new selection
  };

  const handleSelectPart = (partId) => {
    setSelectedPart(partId);
    // Auto-navigate to inspection page when a part is clicked
    setActivePage('inspection');
  };

  const handleNavChange = (pageId) => {
    setActivePage(pageId);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: '#f0f4f8' }}>
        {/* Main content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top bar with Navigation */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              borderBottom: '1px solid #e2e8f0',
              backgroundColor: '#fff',
              position: 'sticky',
              top: 0,
              zIndex: 100,
              boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: 3,
                py: 1.5,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {selectedOrder && (
                  <IconButton
                    size="small"
                    onClick={() => setSelectedOrder(null)}
                    sx={{
                      mr: 1,
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      '&:hover': { backgroundColor: '#f8fafc' },
                    }}
                  >
                    <ArrowBackIcon sx={{ fontSize: 18, color: '#64748b' }} />
                  </IconButton>
                )}
                <Typography sx={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>
                  {activePage === 'dashboard' ? 'QMS DASHBOARD' : activePage.toUpperCase().replace('_', ' ')}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {selectedOrder && (
                  <Paper
                    elevation={0}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 1.5,
                      py: 0.6,
                      borderRadius: '8px',
                      backgroundColor: '#f0f9ff',
                      border: '1px solid #bae6fd',
                    }}
                  >
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: '#22c55e',
                        animation: 'pulse 2s infinite',
                        '@keyframes pulse': {
                          '0%, 100%': { opacity: 1 },
                          '50%': { opacity: 0.4 },
                        },
                      }}
                    />
                    <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#0369a1' }}>
                      Selected: {demoOrders.find((o) => o.id === selectedOrder)?.label}
                    </Typography>
                  </Paper>
                )}
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  QE
                </Box>
              </Box>
            </Box>

            {/* Global navigation removed - now handled in content area */}
          </Box>

          {/* Page content with Persistent Dashboard Header */}
          <Box sx={{ flex: 1, p: 3, display: 'flex', gap: 3, overflow: 'hidden' }}>
            {/* Sidebar (BOM) - Only show if order is selected */}
            {selectedOrder && (
              <Paper
                elevation={0}
                sx={{
                  width: 320,
                  flexShrink: 0,
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  backgroundColor: '#fff',
                }}
              >
                <Box
                  sx={{
                    px: 2,
                    py: 1.8,
                    borderBottom: '1px solid #e2e8f0',
                    backgroundColor: '#f8fafc',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <AccountTreeIcon sx={{ fontSize: 16, color: '#64748b' }} />
                  <Typography sx={{ fontWeight: 700, fontSize: '0.8rem', color: '#0f172a' }}>
                    BILL OF MATERIALS
                  </Typography>
                </Box>
                <Box sx={{ flex: 1, overflowY: 'auto', py: 1 }}>
                  <BomNode
                    node={bomTree}
                    depth={0}
                    selectedPart={selectedPart}
                    onSelectPart={handleSelectPart}
                  />
                </Box>
              </Paper>
            )}

            <Box sx={{ flex: 1, overflowY: 'auto' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* Content area Tabs - Show inside the right panel once selected */}
                {selectedOrder && (
                  <Paper
                    elevation={0}
                    sx={{
                      borderRadius: '16px',
                      border: '1px solid #e2e8f0',
                      mb: -2, // pull content closer
                      overflow: 'hidden',
                    }}
                  >
                    <Tabs
                      value={activePage}
                      onChange={(_, value) => handleNavChange(value)}
                      sx={{
                        minHeight: 56,
                        backgroundColor: '#fff',
                        px: 2,
                        '& .MuiTab-root': {
                          minHeight: 56,
                          textTransform: 'none',
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          color: '#64748b',
                          px: 3,
                          '&.Mui-selected': {
                            color: '#0ea5e9',
                          },
                        },
                        '& .MuiTabs-indicator': {
                          height: 3,
                          borderRadius: '3px 3px 0 0',
                        },
                      }}
                    >
                      {navItems.map((item) => (
                        <Tab
                          key={item.id}
                          value={item.id}
                          label={item.label}
                          icon={item.icon}
                          iconPosition="start"
                        />
                      ))}
                    </Tabs>
                  </Paper>
                )}

                {/* Content area: show specific component when order is selected */}
                {!selectedOrder ? (
                  <Box>
                    <Dashboard selectedOrder={selectedOrder} onSelectOrder={handleSelectOrder} />
                    <EmptyState />
                  </Box>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {activePage === 'dashboard' && <OrderTable selectedOrder={selectedOrder} />}
                    {activePage === 'inspection' && (
                      <InspectionDetails selectedOrder={selectedOrder} selectedPart={selectedPart} />
                    )}
                    {activePage === 'reports' && <Reports selectedOrder={selectedOrder} />}
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
