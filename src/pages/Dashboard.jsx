import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  InputAdornment,
  Tooltip,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RefreshIcon from '@mui/icons-material/Refresh';
import SearchIcon from '@mui/icons-material/Search';
import { demoOrders, orderTableData } from '../data/demoData';

export function OrderTable({ selectedOrder }) {
  const tableRow = selectedOrder ? orderTableData[selectedOrder] : null;
  if (!tableRow) return null;

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 2,
          borderBottom: '1px solid #e2e8f0',
          background: 'linear-gradient(135deg, #f8fafc, #f0f9ff)',
        }}
      >
        <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>
          Production Order Details
        </Typography>
        <Typography sx={{ fontSize: '0.75rem', color: '#64748b', mt: 0.3 }}>
          Selected order information
        </Typography>
      </Box>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8fafc' }}>
              {[
                'Order',
                'Product Number',
                'Project Name',
                'Customer',
                'Quantity',
                'In-house Parts',
                'Outsourced Parts',
              ].map((h) => (
                <TableCell
                  key={h}
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    color: '#475569',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    borderBottom: '2px solid #e2e8f0',
                    py: 1.5,
                  }}
                >
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{
                '&:hover': { backgroundColor: '#f8faff' },
                transition: 'background-color 0.15s',
              }}
            >
              <TableCell sx={{ fontWeight: 600, color: '#0f172a', fontSize: '0.85rem' }}>
                {tableRow.order}
              </TableCell>
              <TableCell>
                <Chip
                  label={tableRow.productNumber}
                  size="small"
                  sx={{
                    backgroundColor: '#dbeafe',
                    color: '#1d4ed8',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    borderRadius: '6px',
                  }}
                />
              </TableCell>
              <TableCell sx={{ color: '#334155', fontSize: '0.85rem', fontWeight: 500 }}>
                {tableRow.projectName}
              </TableCell>
              <TableCell sx={{ color: '#334155', fontSize: '0.85rem' }}>
                {tableRow.customer}
              </TableCell>
              <TableCell>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 28,
                    borderRadius: '8px',
                    backgroundColor: '#dcfce7',
                    color: '#15803d',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                  }}
                >
                  {tableRow.quantity}
                </Box>
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>
                  {tableRow.inHouseParts}
                </Typography>
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>
                  {tableRow.outsourcedParts}
                </Typography>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

export function EmptyState() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        gap: 2,
      }}
    >
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: '20px',
          background: 'linear-gradient(135deg, #e0f2fe, #dbeafe)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SearchIcon sx={{ fontSize: 38, color: '#3b82f6' }} />
      </Box>
      <Typography sx={{ fontSize: '1rem', fontWeight: 600, color: '#334155' }}>
        No Order Selected
      </Typography>
      <Typography sx={{ fontSize: '0.85rem', color: '#94a3b8', textAlign: 'center', maxWidth: 360 }}>
        Use the dropdown above to select a production order or part number to begin.
      </Typography>
    </Box>
  );
}

function Dashboard({ selectedOrder, onSelectOrder }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8faff 100%)',
      }}
    >
      {/* Title */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #16a34a, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(22,163,74,0.3)',
          }}
        >
          <CheckCircleIcon sx={{ color: '#fff', fontSize: 26 }} />
        </Box>
        <Box>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: '#0f172a', lineHeight: 1.2, fontSize: '1.3rem' }}
          >
            Quality Management Dashboard
          </Typography>
          <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.75rem' }}>
            Select a production order to begin inspection workflow
          </Typography>
        </Box>
      </Box>

      {/* Controls Row */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <FormControl sx={{ minWidth: 360 }} size="small">
          <InputLabel>Select Part Number / Production Order</InputLabel>
          <Select
            value={selectedOrder || ''}
            onChange={(e) => onSelectOrder(e.target.value)}
            label="Select Part Number / Production Order"
            displayEmpty
            startAdornment={
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 18, color: '#94a3b8' }} />
              </InputAdornment>
            }
            sx={{
              backgroundColor: '#fff',
              borderRadius: '10px',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' },
            }}
          >
            <MenuItem value="" disabled>
              <em style={{ color: '#94a3b8' }}>Search by Production Order or Part Number</em>
            </MenuItem>
            {demoOrders.map((o) => (
              <MenuItem key={o.id} value={o.id}>
                {o.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Tooltip title="Refresh data">
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            size="medium"
            sx={{
              borderRadius: '10px',
              borderColor: '#e2e8f0',
              color: '#475569',
              textTransform: 'none',
              fontWeight: 600,
              px: 2,
              '&:hover': { borderColor: '#94a3b8', backgroundColor: '#f8fafc' },
            }}
          >
            Refresh
          </Button>
        </Tooltip>

      </Box>
    </Paper>
  );
}

export default Dashboard;
